// Diamond Pass: the paid subscription that turns off ads across Diamond Hub.
//
// MODES (PAYMENTS.mode)
//   'sandbox'  Test purchases. Subscribing turns the Pass on in this browser and charges nothing.
//              The checkout sheet says so. This is the default until a payment processor is connected.
//   'live'     Real purchases through Stripe Payment Links (no server needed to take payment):
//                1. In the Stripe Dashboard create a recurring Price for each plan, then a Payment Link for it.
//                2. Set each link's "After payment" redirect to  https://<your-site>/#/pass?welcome=<plan id>
//                3. Paste the links into PAYMENTS.links below and set mode to 'live'.
//              Optional: paste your Stripe customer-portal link into PAYMENTS.manageUrl so members can cancel.
//   'disabled' Plans and prices are shown, but Subscribe is turned off.
//
// IMPORTANT: the Pass is remembered in the browser (localStorage), which a visitor can edit, and
// it does not follow a member to another device. Before charging real money at scale, add accounts
// and confirm subscriptions on a server (a Stripe webhook), then have this file ask that server.

export const PAYMENTS = {
  mode: 'sandbox',
  currency: 'USD',
  links: { monthly: '', yearly: '' },
  manageUrl: '',
};

export const PLANS = [
  { id: 'monthly', name: 'Monthly', price: 4.99, interval: 'month', months: 1 },
  { id: 'yearly', name: 'Yearly', price: 39.99, interval: 'year', months: 12, best: true },
];

export const PERKS = [
  ['ban', 'No ads anywhere on Diamond Hub'],
  ['chat', 'Ask Agent Diamond Hands: your AI tutor on every lesson'],
  ['sparkle', 'A Diamond Pass badge on your hub'],
  ['heart', 'Directly supports new games, shows and music'],
  ['check', 'Cancel anytime'],
];

const KEY = 'diamondhub.pass.v1';

const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: PAYMENTS.currency }).format(n);
export const priceLabel = plan => `${money(plan.price)}/${plan.interval === 'year' ? 'yr' : 'mo'}`;
export const perMonth = plan => money(plan.price / plan.months);
export function yearlySavings() {
  const m = PLANS.find(p => p.id === 'monthly'), y = PLANS.find(p => p.id === 'yearly');
  return m && y ? Math.round((1 - y.price / (m.price * 12)) * 100) : 0;
}
export const findPlan = id => PLANS.find(p => p.id === id);

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch {
    return null;
  }
}
function write(v) {
  try {
    if (v) localStorage.setItem(KEY, JSON.stringify(v));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage blocked: the Pass lasts for this visit only */
  }
  memory = v;
  document.dispatchEvent(new CustomEvent('passchange', { detail: v }));
}
let memory = read();

export const Pass = {
  get() {
    const v = memory;
    if (!v) return null;
    if (PAYMENTS.mode === 'live' && v.source === 'sandbox') return null;
    if (v.renews && Date.parse(v.renews) < Date.now() && v.source === 'sandbox') return null;
    return v;
  },
  active() {
    return !!this.get();
  },
  plan() {
    const v = this.get();
    return v ? findPlan(v.plan) : null;
  },
  canBuy() {
    return PAYMENTS.mode === 'sandbox' || (PAYMENTS.mode === 'live' && Object.values(PAYMENTS.links).some(Boolean));
  },
  // Returns { redirect: url } for live checkout, or { ok: true } once a sandbox Pass is granted.
  subscribe(planId) {
    const plan = findPlan(planId);
    if (!plan) return { ok: false, message: 'Unknown plan.' };
    if (PAYMENTS.mode === 'live') {
      const url = PAYMENTS.links[plan.id];
      return url ? { redirect: url } : { ok: false, message: 'This plan is not available yet.' };
    }
    if (PAYMENTS.mode !== 'sandbox') return { ok: false, message: 'Subscriptions open soon.' };
    this.grant(plan.id, 'sandbox');
    return { ok: true };
  },
  grant(planId, source) {
    const plan = findPlan(planId);
    if (!plan) return;
    const renews = new Date();
    renews.setMonth(renews.getMonth() + plan.months);
    write({ plan: plan.id, source, since: new Date().toISOString(), renews: renews.toISOString() });
  },
  cancel() {
    write(null);
  },
  // Called on load: a Stripe Payment Link sends members back to #/pass?welcome=<plan>.
  handleReturn(params) {
    const planId = params.get('welcome');
    if (planId && PAYMENTS.mode === 'live' && findPlan(planId) && !this.active()) {
      this.grant(planId, 'stripe');
      return true;
    }
    return false;
  },
};
