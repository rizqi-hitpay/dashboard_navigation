import { createRouter, createWebHistory } from 'vue-router'
import { financePreview, FINANCE_HOME } from '../composables/useFinancePreview.js'
import OverviewContent from '../components/content/OverviewContent.vue'
import BillsPage from '../components/pages/BillsPage.vue'
import AddBillPage from '../components/pages/AddBillPage.vue'
import BillDetailsPage from '../components/pages/BillDetailsPage.vue'
import BillViewPage from '../components/pages/BillViewPage.vue'
import VendorsPage from '../components/pages/VendorsPage.vue'
import CardsPage from '../components/pages/CardsPage.vue'
import TransactionsPage from '../components/pages/TransactionsPage.vue'
import BalancePage from '../components/pages/BalancePage.vue'
import CardDetailsPage from '../components/pages/CardDetailsPage.vue'
import VendorDetailsPage from '../components/pages/VendorDetailsPage.vue'
import ClaimsPage from '../components/pages/ClaimsPage.vue'
import ReimbursementsPage from '../components/pages/ReimbursementsPage.vue'
import ReimbursementDetailPage from '../components/pages/ReimbursementDetailPage.vue'
import BillPaySettingsPage from '../components/pages/BillPaySettingsPage.vue'
import RequestForInformationPage from '../components/pages/RequestForInformationPage.vue'
import AccountVerificationWithChatPage from '../components/pages/AccountVerificationWithChatPage.vue'
import AccountVerificationFullScreenPage from '../components/pages/AccountVerificationFullScreenPage.vue'
import SettingsEmptyStatePage from '../components/pages/SettingsEmptyStatePage.vue'
import UsagePage from '../components/pages/UsagePage.vue'
import BillingPage from '../components/pages/BillingPage.vue'
import LabsPage from '../components/pages/LabsPage.vue'
import LabsCategoryPage from '../components/pages/LabsCategoryPage.vue'
import LabsAppPage from '../components/pages/LabsAppPage.vue'
import MotionGuidelinePage from '../components/pages/MotionGuidelinePage.vue'
import StudioPage from '../components/pages/StudioPage.vue'
import VirtualAccountsPage from '../components/pages/VirtualAccountsPage.vue'
import AnalyticsPage from '../components/pages/AnalyticsPage.vue'
import ReportsPage from '../components/pages/ReportsPage.vue'
import PlaceholderPage from '../components/pages/PlaceholderPage.vue'
import FinanceOverviewPage from '../components/pages/FinanceOverviewPage.vue'
import WebPosPage from '../components/pages/WebPosPage.vue'

const routes = [
  // Finance preview landing: Finance on top + open (see useFinancePreview.js)
  { path: '/finance', redirect: FINANCE_HOME },
  // Menu font comparison preview (see useMenuFontPreview.js)
  { path: '/menu-font', redirect: () => (financePreview.value ? FINANCE_HOME : '/') },
  { path: '/finance/overview', name: 'finance-overview', component: FinanceOverviewPage },
  {
    path: '/',
    name: 'overview',
    component: OverviewContent,
    // The Finance preview has no Payments Overview as home, so it lands on Finance
    beforeEnter: (to, from) => (financePreview.value && !from.name ? FINANCE_HOME : true),
  },
  { path: '/bills', name: 'bills', component: BillsPage },
  { path: '/bills/new', name: 'bill-new', component: AddBillPage },
  { path: '/bills/details', name: 'bill-details', component: BillDetailsPage },
  { path: '/bills/view', name: 'bill-view', component: BillViewPage },
  { path: '/vendors', name: 'vendors', component: VendorsPage },
  { path: '/vendors/details', name: 'vendor-details', component: VendorDetailsPage },
  { path: '/cards', name: 'cards', component: CardsPage },
  { path: '/cards/transactions', name: 'card-transactions', component: TransactionsPage },
  { path: '/cards/balance', name: 'card-balance', component: BalancePage },
  { path: '/cards/details', name: 'card-details', component: CardDetailsPage },
  { path: '/claims', name: 'claims', component: ClaimsPage },
  { path: '/claims/reimbursements', name: 'reimbursements', component: ReimbursementsPage },
  { path: '/claims/reimbursements/:id', name: 'reimbursement-detail', component: ReimbursementDetailPage },
  { path: '/settings', name: 'settings', component: BillPaySettingsPage },
  { path: '/settings/account-verification', name: 'account-verification', component: AccountVerificationWithChatPage, alias: '/settings/account-verification-with-chat' },
  { path: '/settings/request-for-information', name: 'request-for-information', component: RequestForInformationPage },
  { path: '/settings/account-verification-full-screen', name: 'account-verification-full-screen', component: AccountVerificationFullScreenPage, meta: { fullPage: true } },
  { path: '/settings/usage', name: 'settings-usage', component: UsagePage },
  { path: '/settings/billing', name: 'settings-billing', component: BillingPage },
  { path: '/labs', name: 'labs', component: LabsPage },
  { path: '/labs/app/to-do-list', name: 'labs-app-todo', component: LabsAppPage },
  { path: '/labs/:category', name: 'labs-category', component: LabsCategoryPage },
  // Settings menus without real content yet → per-menu empty state
  { path: '/settings/:slug', name: 'settings-empty', component: SettingsEmptyStatePage },
  { path: '/virtual-accounts', name: 'virtual-accounts', component: VirtualAccountsPage },
  { path: '/web-pos', name: 'web-pos', component: WebPosPage },
  { path: '/reports', name: 'reports', component: ReportsPage },
  { path: '/analytics', name: 'analytics', component: AnalyticsPage },
  { path: '/studio', name: 'studio', component: StudioPage },
  { path: '/motion', name: 'motion', component: MotionGuidelinePage, meta: { fullPage: true } },
  // Any other link falls back to a "coming soon" placeholder
  { path: '/:pathMatch(.*)*', name: 'placeholder', component: PlaceholderPage },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
