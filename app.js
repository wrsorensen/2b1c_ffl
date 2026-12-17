/*
  2B1C FFL
  v1.8.2 - Hall of Fame consistency: every season (reigning champ too)
  is year on the left, throne + owners on the right, first loser and
  last place listed under. Final standings popup restyled to match
  (big outlined year, thrones for 1st/2nd, red Last tag). styles.css and
  app.js now load with a version tag so phones pick up new releases.
  v1.8.1 - Hall of Fame tightened: smaller year numbers, trophies, ribbon
  and spacing so each season takes about half the height. Bottom tab
  renamed Champs -> HOF. Hero shows the big year too; year sits beside
  the champion and Standings sits right, so info fills the width. Award drawer toned down: compact rows,
  small icons, no big gold tiles.
  v1.8.0 - Hall of Fame (Champs tab rework). Newest champion is a gold
  hero banner with a big throne; older seasons are banners led by a huge
  outlined year, so seasons no longer run together. Runner-up ("First
  loser", silver throne) and last place are one-liners. Each card has a
  "Final standings" link instead of being a hidden button. The purple
  participation ribbon now hangs from the banner corner and opens a 2x2
  award wall; the 4 locked awards collapse into one line. The live season
  fills its champion/runner-up from ESPN's championship game when the
  Champions sheet has no row yet (marked "From ESPN"). Oracle button is
  hidden on this tab. Intro card removed.
  v1.7.0 - Champs + Awards. Champs tab now shows each season's champion
  with a gold "Golden Throne" trophy, the runner-up with a silver one, and
  a Last Place Shame line taken from the LeagueHistory rows (highest
  FinalRank). Seasons from 2026 on get a purple participation-ribbon
  button ("'26 Participation Trophies") that opens that year's awards.
  Robbed, JV Wins, Cease And Desist and By The Foreskin are computed from
  ESPN's regular-season scoreboards (loaded only when the ribbon is
  tapped); the four lineup/projection awards show "unlocks next season".
  If the live season has no Champions row yet it still gets a card.
  Art lives in assets/awards/.
  v1.6.33 - Audit top 5. (1) Oracle button hidden on Shit Show so it stops
  covering Send. (2) Scores first on Home: slogan moved to the login
  screen, Hot Sheet starts collapsed to a one-line teaser (tap to open;
  your own open/closed choice is still remembered). (3) Fewer server
  calls: ESPN cards refresh every 2 minutes instead of every 25 seconds
  (ESPN.gs caches 5 minutes anyway), Hot Sheet reuses loaded standings
  and isn't re-fetched for the same week within 10 minutes. (4) One
  "ESPN didn't respond" banner with a Retry button; read-only calls retry
  once after a network error/timeout; a failed ESPN settings call no
  longer flips the week to Week 1. (5) OneSignal init points at the site
  root instead of the old /2b1c_ffl/ folder.
  v1.6.32 - Playoff bracket on Home. During playoff weeks the scoreboard
  card becomes the bracket: winners-bracket games as big tiles with seeds,
  live score, projection, a projected-share bar and who the winner faces
  next, plus byes in round 1 and a "View full bracket" button that loads
  every playoff round on demand (swipe sideways on a phone). Losers'
  consolation games get their own Toilet Bowl card under it. Everything
  is driven by ESPN's playoff seeds + each round's results (ESPN sends
  playoffTierType "NONE" for this league, confirmed live), so no league
  format is hardcoded; regular-season weeks render exactly as before.
  Week picker/next arrow now reach the playoff weeks (15-17). Needs ESPN.gs
  v1.6.9.25 deployed for the seeds - without it the app keeps the normal
  scoreboard.
  v1.6.31 - Standings redesign for mobile. Old row layout was a single
  nowrap line (rank | name | "{record} - {PF} PF") that squeezed a long
  team name and the stats together - on a phone, names already truncated
  before adding a third stat. New renderStandingRow_ is two lines: full-
  width rank+name on top, a wrapping row of labeled stat chips (Record /
  Div / PF) below. Also adds the division/conference record itself
  (divisionWins/Losses/Ties, new formatDivisionRecord_) - ESPN was already
  being asked for it, Code/ESPN.gs just never read record.division, only
  record.overall. Needs the matching ESPN.gs v1.6.9.24 deployed too.

  v1.6.30 - Caught live right after v1.6.29 shipped: a second wastedTalent
  template ("let X points rot on the bench") also named a team but no
  player, which reads exactly like Manager Malfunction's whole-bench
  total even though Wasted Talent is always a single player - genuinely
  confusing, not just a rotation artifact this time. Added the player's
  name back into that line.

  v1.6.29 - Hot Sheet template rotation was broken: hotSheetTemplateIndex_
  hashed "{week}-{category}" directly and modded it, and that hash has
  weak avalanche on short sequential strings - confirmed live, mercyKilling
  repeated the same line 4 weeks straight (wk 10-13), seriouslyWtf 3 weeks
  straight. Replaced with a deterministic shuffled ORDER per category (via
  a real splitmix32-style integer mixer, not string hashing) and step
  through one slot per week - guarantees every template in a category
  fires once before any of them repeat. Repeats are still mathematically
  unavoidable past 5 occurrences of a category that fires every single
  week (only 5 lines exist per category) - that needs more templates
  written, not a logic fix, flagged separately. Also: one of the 5
  wastedTalent templates never named the team at all (the "riding pine"
  one) - caught live since it kept landing on it under the still-broken
  rotation. Fixed the line itself too, independent of the rotation fix.

  v1.6.27 - Historic weeks now auto-collapse the Hot Sheet card when you
  arrow/pick your way to a past week, so you land on the week's scoreboard
  without the recap taking up the whole screen first. One-time nudge on
  the DOM, not a saved preference - doesn't touch the live week's own
  collapse state, and doesn't re-fight you if you reopen it while still
  browsing that same past week.

  v1.6.25 - Three fixes from live testing:
  (1) Real bug, not just a week-arrows side effect: loadEspnDashboard
  called loadHotSheet_() with no args on every refresh (including the 25s
  auto-refresh), ignoring state.viewingWeek - so Hot Sheet silently
  snapped back to the live week's recap while you were mid-read on a past
  week. Now respects viewingWeek the same way selectScoreboardWeek_
  already did.
  (2) Header logo (brand area, top left) is now tappable - jumps to Home.
  (3) Both the header logo AND the bottom-nav Home button now also reset
  Scoreboard back to the live/current week (goHomeDefault_) - previously
  Home just switched tabs and left you wherever you'd arrowed/picked to.
  v1.6.24 - Scoreboard header tweak: title and arrows now vertically
  centered as a group (zeroed the title's default top margin that was
  throwing it slightly off-center against the arrows).
  v1.6.23 - Scoreboard header tweak: arrows pushed to the outer edges of
  the header bar (was hugging the title) and dropped the circular
  pill/button chrome around them - just the glyph now, no visible
  button-looking box.
  v1.6.22 - Scoreboard header: added prev/next week arrows flanking the
  title (step one week at a time) since hover tooltips don't exist on
  phones, where this app mostly lives - a visible, obviously-tappable
  affordance beats a hidden one. Tapping the title text itself still opens
  the full week picker for jumping further than one week. Arrows stop
  their click from also firing the header's own click-opens-picker
  handler.
  v1.6.21 - Scoreboard header redesign. Removed the separate status chip
  and the card's collapse-toggle behavior - the whole header is now one
  centered, clickable title that opens the week picker (was previously
  only a small chip button, with the header itself doing collapse/expand
  like every other Home card). Title text now carries everything that
  used to be split across chip + pill: "Projected - Week N" / "Live
  Scoreboard - Week N" / "Scoreboard - Week N" for a past week you're
  browsing. The green live-week dot moved out of the card entirely, up
  next to the "Updated ..." timestamp at the top of Home.
  v1.6.20 - Projected scoreboard visual pass (v1.6.19 feedback - the
  per-row "Proj." tag on every single line was cluttered/redundant once
  the whole card already reads as projected). Removed the per-row tag
  entirely. Card background tint is now bold/obvious (flat gold wash, not
  a subtle corner gradient) when the whole week is still projected, and
  the title itself becomes a highlighted gold pill badge reading
  "Projected" instead of plain text. Per-row tint for the mixed-week case
  (some games live, some not) is unchanged - still there, just without
  the text tag.
  v1.6.19 - Projected scoreboard. Scoreboard card now shows each game's
  ESPN projected score (real data, confirmed live via testEspnProjectedPoints
  in Code.gs) instead of 0-0 until that specific game has a real score -
  per game, not per week, so Thursday night can go live while Sunday's
  games still show projected. Projected rows get a subtle gold tint + a
  small "Proj." tag; if the whole week is still projected the card title
  swaps to "Projected" and the card itself gets the same tint. No clock or
  timezone logic anywhere - purely driven by whether ESPN has a real score
  yet. Frontend-only, no backend/Code.gs change needed (the projected
  field was already being pulled, just unused).
  v1.6.16 - Version History cleanup. Removed the separate Commish Tools >
  Release Notes admin screen - it was a redundant extra click. The
  commissioner now sees show/hide toggles right inside the same Version
  History drawer (Settings) everyone uses; regular managers see the plain
  list, no toggles, same as before. Backend endpoints unchanged
  (getReleaseNotesAdmin/setReleaseNoteVisible), just called from a
  different place in the UI.
  v1.6.15 - Who's Paid list now shows one line per TEAM, not per manager.
  A co-managed team (two manager rows sharing the same TeamName) only owes
  one $100 buy-in, so it's grouped: team name + "Manager & Co-Manager",
  single Paid/Unpaid badge (paid if EITHER manager's row is marked paid -
  doesn't matter which one Commish toggles). Frontend-only - the toggle in
  Commish Tools > Manager Info is unchanged, still one row per manager.
  v1.6.14 - Dues tracking (backlog item, Will chose to build it now instead
  of next season). New public "Who's Paid" card on the Pay tab, sorted
  unpaid-first. Commish Tools > Manager Info gets a Paid toggle next to the
  PIN field (same pattern as PIN save, instant on change rather than a
  Save click). Backend: new "Paid" column on the Managers sheet + new
  setManagerPaid action (Code.gs v1.6.14) - see that file's own changelog.
  v1.6.13 - Pay tab: replaced the never-built "QR coming soon" placeholders
  with real tap-to-pay buttons - Venmo (venmo.com/u/wrsorensen) and Cash App
  (cash.app/$wrsorensen), Will's real handles. No QR code - useless once
  you're already looking at this on your phone, which is the normal case.
  Optional settings.venmoUsername/settings.cashAppTag let this be changed
  from the Settings sheet later without a code push; falls back to the
  real handles hardcoded here if those aren't set.
  v1.6.12 - Commish Tools cleanup: the 7 stacked cards (Spotlight,
  Announcement, Poll, Manager Info, Release Notes, Commissioner Desk,
  Draft Central) are no longer all dumped on one scrolling page. Commish
  tab now opens to a Settings-style row menu (icon + label), grouped into
  Communicate/Manage League/Dashboard; tapping a row focuses just that one
  card full-page with a "‹ Commish Tools" back row. Cards themselves are
  untouched (same ids, same JS, same spotlight/reorder logic) - this is
  pure show/hide via a new .commish-tool-active class, no DOM reparenting,
  so it can't fight the existing spotlightCardToTop_/restoreCommishOrder_
  logic that moves Commissioner Desk/Draft Central onto Home. Re-entering
  the Commish tab always resets back to the menu view.
  v1.6.11 - Settings drawer redesign: every row now has an icon badge,
  grouped under a new "League" section (Version History, Announcements)
  alongside Notifications/Support/Commissioner. Version History is back
  (fully removed at v1.6.5) - same ReleaseNotes backend, now newest-first.
  New: Announcements History - lists past commissioner announcements
  (Code.gs now persists every send to a new Announcements sheet tab), with
  a local/browser-only unread dot same pattern as the Trash badge.
  v1.6.10 - Renamed the bot "2B1C Bot" -> "The Oracle" everywhere in the
  UI (FAB button, drawer title/label, error text), swapped the FAB icon
  from a football emoji to a crystal ball, and rewrote the intro message
  with some trash talk instead of a flat feature list.
  v1.6.9 - Updated the bot drawer's intro message - it now has FantasyPros
  rankings (Code.gs v0.6.7), so "not player rankings" was stale. No other
  change.
  v1.6.8 - 2B1C Bot frontend. FAB button (bottom-right, above nav) opens a
  chat drawer that calls the new askLeagueBot backend endpoint using the
  existing logged-in manager/PIN. No new auth, no new storage - just a
  drawer + a fetch, matching the existing drawer pattern (openRuleChangesDrawer_
  etc). No FantasyPros data yet - bot answers from live ESPN standings only.
  v1.6.6 - Settings drawer redesign: grouped into labeled sections
  (Notifications / Support / Commissioner), action rows now a clean
  list-row style (icon + label + chevron) instead of stacked pill buttons.
  Renamed "Shit Show Notifications" to "Push Notifications" and fixed the
  description - it's a single global OneSignal opt-in/out, not scoped to
  just Shit Show, so the old label was misleading.
  v1.6.5 - Killed What's New entirely - gone from Settings. Code.gs's
  ReleaseNotes sheet/endpoints are left in place (harmless, unused) in case
  this comes back later; nothing to clean up on the backend for this one.
  v1.6.4 - Dropped the topbar help-desk icon, wasn't it. Now it's a row in
  the Settings list ("💬 Suggest a change / Ask a question"), same place as
  Commish Tools and Logout.
  v1.6.3 - Mobile testing fixes: help desk button moved out of a floating
  overlay (was colliding with the bottom nav) into the topbar next to
  Settings - always visible, no collision. Commish is reached through
  Settings > Commish Tools now instead of its own bottom-nav slot (nav
  button was already commissioner-only/hidden from everyone else - this
  was purely decluttering Will's own nav). Help desk submissions now also
  email the commissioner (Code.gs).
  v1.6.2 - Three fixes from testing: (1) What's New simplified to just the
  single latest entry, no more "Show older updates" toggle/list. (2) Rule
  badges redesigned - dropped the bordered pill for a plain bold label with
  a small color dot. (3) Replaced the inline "Suggest a change" box at the
  bottom of Rules with a global floating help-desk button (bottom-right,
  all tabs) offering Suggest a change / Ask a question - same backend
  endpoint, just a better entry point.
  v1.6.0 - What's New (Settings) now reads from the ReleaseNotes Sheet tab
  instead of a hardcoded list in this file - add/edit entries yourself,
  no code deploy needed. New Commish tab "Release Notes" card lets you
  toggle which entries are public. Public-facing UI is unchanged.
  v1.5.4 - Rules tab: badge chip now sits in the same row as the 👍👎 vote
  buttons instead of its own line above. Badge redesigned as a subtle
  outlined pill (border + gold-soft text, no solid fill) instead of the
  heavier gold block it was.
  v1.5.3 - Rules tab: fixed the "loud" full-width Changed-for-'26 badge (a
  CSS specificity bug - .rule-row span was forcing display:block onto it,
  not actual design). Vote widget no longer shows the comment box by
  default - picking 👍/👎 reveals it plus a Submit button, comment doesn't
  post until Submit is clicked. Placeholder now reads "Explain why you're
  bitchin'".
  v1.5.2 - Rules tab cleanup: killed the leftover "Confirmed"/"Final"/"Needs
  review" status tag that was still sitting on the right of every rule row -
  that was separate, older cruft from before the Badge system existed.
  Untouched rules are blank now; the "Changed for '26"/"Considering for '27"
  badge chip is the only tag, exactly as planned.
  v1.5.1 - Rules tab cleanup: the 2026 Changes list was crowding the page
  sitting inline above the rule search, so it's now a small "Changes from
  last year" link on the right side of the search row that opens a popout
  with the same votable list. Per-row badges + vote widgets inside each
  flagged rule's accordion entry are unchanged.
  v1.5.0 - 2026 Changes feature: Rules tab now flags rules that changed for
  2026 ("Changed for '26") or are being floated for 2027 ("Considering for
  '27"), with an inline 👍👎 vote + optional comment on each flagged rule -
  one locked vote per manager, no revote, public tallies and comments. Also
  adds a "Suggest a change" catch-all box at the bottom of Rules for anything
  not flagged. Also folds in the v1.4.1 fix that was never shipped: dropped
  the confusing "Final:"/"Baseline:" label on every rule row - just shows the
  plain value now.
*/
const APPS_SCRIPT_API_URL = "https://script.google.com/macros/s/AKfycbx1r1DRzTOZj9wy1NRspGRc-Nq51oypZGl6upojMG4NUGmZMH7GMCPPWBClFRl08rAtaA/exec";
const APP_DATA_CACHE_KEY = "2b1cAppDataCacheV1";
const APP_DATA_CACHE_TIME_KEY = "2b1cAppDataCacheTimeV1";
const LAST_LOADING_LINE_KEY = "2b1cLastLoadingLineV1";
const TRASH_SEEN_KEY = "2b1cTrashSeenKeyV1";
const ANNOUNCEMENTS_SEEN_KEY = "2b1cAnnouncementsSeenKeyV1";
const CARD_COLLAPSE_KEY_PREFIX = "2b1cCardCollapsedV1";
const HOME_CARD_IDS = ["standingsCard", "hotSheetCard"];
const COMMISH_CARD_IDS = ["commishAnnounceCard", "commishPollsCard", "commishManagersCard"];

const AUTO_REFRESH_MS = 25000;
// ESPN cards (settings/standings/scoreboard/Hot Sheet) refresh on their own
// slower clock; the 25s tick above only re-pulls league data (feed etc.).
const ESPN_REFRESH_MS = 120000;
const HOT_SHEET_REFRESH_MS = 600000;
// Read-only actions that are safe to send twice. Writes (posts, votes,
// admin changes) are never retried, so nothing can double-submit.
const RETRYABLE_API_ACTIONS = new Set([
  "getLoginBootstrap", "getAppData", "espnSettings", "espnStandings",
  "espnScoreboard", "espnRosters", "getMyRuleVotes"
]);

// Release notes shown in Settings > Version History live in the ReleaseNotes
// Sheet tab (Version/Date/Summary/Visible), not hardcoded here - Will adds
// and edits entries himself. There's no separate Commish Tools admin screen
// for this anymore (removed - redundant extra click): the commissioner sees
// visibility toggles right inside the same Version History drawer everyone
// uses, driven by isCommissioner_() in openVersionHistoryDrawer_() below.
// See getReleaseNotesPublic_ / getReleaseNotesAdminPublic_ /
// setReleaseNoteVisiblePublic_ in Code.gs.

// Fallback only - the real list comes from Settings (key "reactionEmojis") so
// Will can edit it without a code push. Kept in sync with Code.gs's default.
const DEFAULT_REACTION_EMOJIS = ["🔥", "💀", "😂", "👍", "🤡", "👎", "😲", "😘", "🤑", "💩"];
const LONG_PRESS_MS = 450;

const state = {
  loggedIn: false,
  manager: localStorage.getItem("managerName") || "",
  pin: localStorage.getItem("managerPin") || "",
  teamName: localStorage.getItem("teamName") || "",
  role: "",
  currentTab: "home",
  appData: readCachedAppData(),
  lastUpdatedAt: readCachedAppDataTime(),
  loginBootstrap: null,
  trashTimer: null,
  refreshDataLoading: false,
  refreshStatusTimer: null,
  trashSeenKey: localStorage.getItem(TRASH_SEEN_KEY) || "",
  espnDashboardLoading: false,
  espnDashboardLoadedAt: null,
  expandedRuleAreas: new Set(),
  ruleQuery: "",
  currentWeek: 1,
  liveWeek: 1,
  totalWeeks: null,
  viewingWeek: null,
  spotlightCard: "none",
  rosterWeek: null,
  rosterByTeamId: null,
  rosterLoading: false,
  isPostingTrash: false,
  feedReplyToId: "",
  feedUnreadCutKey: "",
  expandedFeedMessages: new Set(),
  reactionEmojis: DEFAULT_REACTION_EMOJIS,
  openReactionPalette: null,
  myRuleVotes: {},
  myRuleVotesLoaded: false
};

const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");
const loginStatus = document.getElementById("loginStatus");
const loginManagerSelect = document.getElementById("loginManagerSelect");
const loginPinInput = document.getElementById("loginPinInput");
const enterBtn = document.getElementById("enterBtn");
const clearBtn = document.getElementById("clearBtn");
const feedList = document.getElementById("feedList");
const feedScroll = document.getElementById("feedScroll");

const hasSavedLogin = Boolean(state.manager && state.pin);
if (hasSavedLogin) {
  setLoginBusy(true, randomLoadingLine());
}

enterBtn.addEventListener("click", () => login(false));
clearBtn.addEventListener("click", clearSaved);
document.getElementById("createPollBtn")?.addEventListener("click", createPoll_);
document.getElementById("closePollBtn")?.addEventListener("click", closeActivePoll_);
document.getElementById("addManagerBtn")?.addEventListener("click", addManager_);
document.getElementById("feedSendBtn")?.addEventListener("click", sendFeedMessage);
document.getElementById("feedReplyChipClear")?.addEventListener("click", clearFeedReply);
document.getElementById("refreshTrashBtn").addEventListener("click", () => refreshData(false));
setupFeedComposer_();
document.getElementById("standingsRows")?.addEventListener("click", handleTeamRowClick_);
document.getElementById("standingsRows")?.addEventListener("keydown", handleTeamRowKeydown_);
document.getElementById("scoreboardBody")?.addEventListener("click", handleTeamRowClick_);
document.getElementById("scoreboardBody")?.addEventListener("keydown", handleTeamRowKeydown_);
document.getElementById("scoreboardBody")?.addEventListener("click", (event) => {
  const btn = event.target.closest("#bracketToggleBtn");
  if (btn) toggleFullBracket_(btn);
});
document.getElementById("toiletBowlList")?.addEventListener("click", handleTeamRowClick_);
document.getElementById("toiletBowlList")?.addEventListener("keydown", handleTeamRowKeydown_);
document.querySelectorAll(".card-head-toggle[data-card-id]").forEach((head) => {
  head.addEventListener("click", () => toggleCardCollapse_(head.dataset.cardId));
  head.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggleCardCollapse_(head.dataset.cardId);
  });
});

document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    // Home is special-cased: it's also the "take me back to right now"
    // button, same as the header logo - see goHomeDefault_.
    if (button.dataset.tab === "home") {
      goHomeDefault_();
    } else {
      showTab(button.dataset.tab);
    }
  });
});

document.getElementById("brandHomeBtn")?.addEventListener("click", goHomeDefault_);
document.getElementById("brandHomeBtn")?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  goHomeDefault_();
});

// Tapping the header logo or the bottom-nav Home button always resets back
// to the live/current week's Scoreboard, not wherever you'd arrowed/picked
// to - a past week you were browsing doesn't silently stick once you've
// navigated away from it.
function goHomeDefault_() {
  showTab("home");
  if (state.liveWeek) selectScoreboardWeek_(state.liveWeek);
}

document.getElementById("scoreboardCardHead")?.addEventListener("click", () => openWeekPicker_());
document.getElementById("scoreboardCardHead")?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  openWeekPicker_();
});
document.getElementById("scoreboardPrevWeekBtn")?.addEventListener("click", (event) => {
  event.stopPropagation();
  stepScoreboardWeek_(-1);
});
document.getElementById("scoreboardNextWeekBtn")?.addEventListener("click", (event) => {
  event.stopPropagation();
  stepScoreboardWeek_(1);
});

document.getElementById("spotlightSelect")?.addEventListener("change", (event) => {
  setSpotlightCard_(event.target.value);
});

document.getElementById("shitShowUnreadBanner")?.addEventListener("click", () => showTab("trash"));

document.getElementById("notifSettingsBtn")?.addEventListener("click", openNotifSettingsDrawer_);
document.getElementById("botFabBtn")?.addEventListener("click", openBotDrawer_);
document.getElementById("espnRetryBtn")?.addEventListener("click", () => {
  if (state.loggedIn) loadEspnDashboard();
});
document.getElementById("sendAnnounceBtn")?.addEventListener("click", sendAnnouncement_);

// Runs any queued OneSignal call once the SDK is ready. Safe to call even
// before the SDK script has loaded - OneSignalDeferred just queues it.
function withOneSignal_(fn) {
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(fn);
}

// Ties this browser/device to the logged-in manager's name so the backend
// can target pushes at them specifically (Code.gs sends to these external
// IDs). Called after every successful login.
function tagOneSignalDevice_(managerName) {
  if (!managerName) return;
  withOneSignal_((OneSignal) => OneSignal.login(managerName));
}

// Clears the device's manager tag on logout so a shared/borrowed device
// doesn't keep getting pushes meant for the previous person.
function untagOneSignalDevice_() {
  withOneSignal_((OneSignal) => OneSignal.logout());
}

function openNotifSettingsDrawer_() {
  const existing = document.getElementById("notifSettingsDrawer");
  if (existing) existing.remove();

  const supported = typeof Notification !== "undefined";
  const permission = supported ? Notification.permission : "denied";

  const unreadAnnouncements = getUnreadAnnouncementCount_();

  const drawer = document.createElement("div");
  drawer.id = "notifSettingsDrawer";
  drawer.className = "drawer-backdrop week-picker-backdrop";
  drawer.innerHTML = `
    <section class="week-picker-panel" role="dialog" aria-modal="true" aria-label="Settings">
      <div class="week-picker-head">
        <h4>Settings</h4>
        <button class="ghost-btn week-picker-close" type="button" aria-label="Close">&times;</button>
      </div>
      <div class="notif-settings-body">
        <div class="settings-section">
          <p class="settings-section-label">Notifications</p>
          <div class="notif-toggle-row">
            <div class="settings-list-row-left">
              <span class="settings-icon-badge">🔔</span>
              <div>
                <strong>Push Notifications</strong>
                <p class="muted compact-note">Get notified about new Shit Show posts and commissioner announcements.</p>
              </div>
            </div>
            <label class="notif-toggle-switch">
              <input type="checkbox" id="notifToggleInput">
              <span class="notif-toggle-slider"></span>
            </label>
          </div>
          <p id="notifSettingsStatus" class="muted compact-note"></p>
        </div>

        <div class="settings-section">
          <p class="settings-section-label">League</p>
          <button class="settings-list-row" id="settingsAnnouncementsBtn" type="button">
            <span class="settings-list-row-left">
              <span class="settings-icon-badge">📣</span>
              <span>
                Announcements
                ${unreadAnnouncements ? `<span class="settings-unread-dot" aria-label="${unreadAnnouncements} new"></span>` : ""}
              </span>
            </span>
            <span class="settings-list-chevron">›</span>
          </button>
          <button class="settings-list-row" id="settingsVersionHistoryBtn" type="button">
            <span class="settings-list-row-left">
              <span class="settings-icon-badge">🗂️</span>
              <span>
                Version History
                <span class="settings-list-sub">v1.6.11</span>
              </span>
            </span>
            <span class="settings-list-chevron">›</span>
          </button>
        </div>

        <div class="settings-section">
          <p class="settings-section-label">Support</p>
          <button class="settings-list-row" id="settingsHelpDeskBtn" type="button">
            <span class="settings-list-row-left">
              <span class="settings-icon-badge">💬</span>
              <span>Suggest a change / Ask a question</span>
            </span>
            <span class="settings-list-chevron">›</span>
          </button>
        </div>

        ${isCommissioner_() ? `
        <div class="settings-section">
          <p class="settings-section-label">Commissioner</p>
          <button class="settings-list-row" id="settingsCommishBtn" type="button">
            <span class="settings-list-row-left">
              <span class="settings-icon-badge">⚑</span>
              <span>Commish Tools</span>
            </span>
            <span class="settings-list-chevron">›</span>
          </button>
        </div>` : ""}

        <div class="settings-section">
          <button class="settings-list-row settings-list-row-danger" id="settingsLogoutBtn" type="button">
            <span class="settings-list-row-left">
              <span class="settings-icon-badge">🚪</span>
              <span>Logout</span>
            </span>
            <span class="settings-list-chevron">›</span>
          </button>
        </div>
      </div>
    </section>
  `;

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) drawer.remove();
  });
  document.body.appendChild(drawer);
  drawer.querySelector(".week-picker-close").addEventListener("click", () => drawer.remove());
  drawer.querySelector("#settingsLogoutBtn").addEventListener("click", () => {
    drawer.remove();
    logout();
  });
  drawer.querySelector("#settingsHelpDeskBtn").addEventListener("click", () => {
    drawer.remove();
    openHelpDeskDrawer_();
  });
  drawer.querySelector("#settingsVersionHistoryBtn").addEventListener("click", () => {
    drawer.remove();
    openVersionHistoryDrawer_();
  });
  drawer.querySelector("#settingsAnnouncementsBtn").addEventListener("click", () => {
    drawer.remove();
    openAnnouncementsDrawer_();
  });
  const commishBtn = drawer.querySelector("#settingsCommishBtn");
  if (commishBtn) {
    commishBtn.addEventListener("click", () => {
      drawer.remove();
      showTab("commish");
    });
  }

  const toggle = document.getElementById("notifToggleInput");
  const status = document.getElementById("notifSettingsStatus");

  if (!supported) {
    toggle.disabled = true;
    status.textContent = "Push notifications aren't supported in this browser.";
    return;
  }

  if (permission === "denied") {
    toggle.disabled = true;
    status.textContent = "Notifications are blocked for this app in your browser/phone settings. Enable them there, then reopen this.";
    return;
  }

  withOneSignal_((OneSignal) => {
    toggle.checked = Boolean(OneSignal.User.PushSubscription.optedIn);
  });

  toggle.addEventListener("change", () => {
    if (toggle.checked) {
      if (permission === "default") {
        // First time this device is opting in - needs the real browser
        // permission prompt, not just the OneSignal-side opt-in.
        withOneSignal_((OneSignal) => OneSignal.Slidedown.promptPush({ force: true }));
        status.textContent = "Check for a prompt to allow notifications...";
      } else {
        withOneSignal_((OneSignal) => OneSignal.User.PushSubscription.optIn());
        status.textContent = "Notifications on.";
      }
    } else {
      withOneSignal_((OneSignal) => OneSignal.User.PushSubscription.optOut());
      status.textContent = "Notifications off.";
    }
  });
}

// Local/browser-only unread tracking for Announcements, same pattern as the
// Trash unread badge (TRASH_SEEN_KEY) - not cross-device, just a nice-to-have
// so the Settings row can show a dot when something new came in.
function getAnnouncementsKey_(a) {
  return `${a?.timestamp || ""}|${a?.title || ""}`;
}

function getUnreadAnnouncementCount_() {
  const list = state.appData?.announcements || [];
  if (!list.length) return 0;

  let seenKey = null;
  try {
    seenKey = localStorage.getItem(ANNOUNCEMENTS_SEEN_KEY);
  } catch (_) {
    return 0;
  }
  if (!seenKey) return 0;

  let count = 0;
  for (const a of list) {
    if (getAnnouncementsKey_(a) === seenKey) break;
    count += 1;
  }
  return count;
}

function markAnnouncementsSeen_() {
  const list = state.appData?.announcements || [];
  if (!list.length) return;
  try {
    localStorage.setItem(ANNOUNCEMENTS_SEEN_KEY, getAnnouncementsKey_(list[0]));
  } catch (_) {
    // Local unread state is nice-to-have only.
  }
}

function openAnnouncementsDrawer_() {
  const existing = document.getElementById("announcementsHistoryDrawer");
  if (existing) existing.remove();

  const list = state.appData?.announcements || [];

  const itemsHtml = list.length
    ? list.map((a) => `
        <div class="history-item">
          <div class="history-item-top">
            <strong class="history-item-title">${escapeHtml(a.title)}</strong>
            <span class="history-item-date">${escapeHtml(a.timestamp)}</span>
          </div>
          <p class="history-item-message">${escapeHtml(a.message)}</p>
        </div>
      `).join("")
    : `<p class="history-empty">No announcements yet.</p>`;

  const drawer = document.createElement("div");
  drawer.id = "announcementsHistoryDrawer";
  drawer.className = "drawer-backdrop week-picker-backdrop";
  drawer.innerHTML = `
    <section class="week-picker-panel" role="dialog" aria-modal="true" aria-label="Announcements">
      <div class="week-picker-head">
        <h4>📣 Announcements</h4>
        <button class="ghost-btn week-picker-close" type="button" aria-label="Close">&times;</button>
      </div>
      <div class="history-list">${itemsHtml}</div>
    </section>
  `;

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) drawer.remove();
  });
  document.body.appendChild(drawer);
  drawer.querySelector(".week-picker-close").addEventListener("click", () => drawer.remove());

  markAnnouncementsSeen_();
}

function renderVersionHistoryItems_(list, isAdmin) {
  if (!Array.isArray(list) || !list.length) {
    return `<p class="history-empty">No version history yet.</p>`;
  }

  return list.map((r) => `
    <div class="history-item">
      <div class="history-item-top">
        <strong class="history-item-title">${escapeHtml(r.version)}</strong>
        <span class="history-item-date">${escapeHtml(r.date)}</span>
      </div>
      <p class="history-item-message">${escapeHtml(r.summary)}</p>
      ${isAdmin ? `
        <label class="notif-toggle-switch history-item-admin-toggle">
          <input type="checkbox" class="history-item-visible-toggle" data-version="${escapeHtml(r.version)}" ${r.visible ? "checked" : ""}>
          <span class="notif-toggle-slider"></span>
        </label>
      ` : ""}
    </div>
  `).join("");
}

// Same drawer for everyone - the commissioner just gets a visibility toggle
// on each entry, baked right in, instead of a separate Commish Tools screen
// (that admin card was removed; this replaces it, one less click for Will).
// Regular managers still get the plain public list (state.appData.whatsNew,
// already visible-only + newest-first from getReleaseNotesPublic_).
async function openVersionHistoryDrawer_() {
  const existing = document.getElementById("versionHistoryDrawer");
  if (existing) existing.remove();

  const isAdmin = isCommissioner_();
  const publicList = state.appData?.whatsNew || [];
  const itemsHtml = renderVersionHistoryItems_(publicList, false);

  const drawer = document.createElement("div");
  drawer.id = "versionHistoryDrawer";
  drawer.className = "drawer-backdrop week-picker-backdrop";
  drawer.innerHTML = `
    <section class="week-picker-panel" role="dialog" aria-modal="true" aria-label="Version History">
      <div class="week-picker-head">
        <h4>🗂️ Version History</h4>
        <button class="ghost-btn week-picker-close" type="button" aria-label="Close">&times;</button>
      </div>
      <div class="history-list" id="versionHistoryList">${itemsHtml}</div>
    </section>
  `;

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) drawer.remove();
  });
  document.body.appendChild(drawer);
  drawer.querySelector(".week-picker-close").addEventListener("click", () => drawer.remove());

  if (!isAdmin) return;

  const listEl = document.getElementById("versionHistoryList");
  try {
    const res = await api("getReleaseNotesAdmin", { manager: state.manager, pin: state.pin });
    const adminList = res.data || [];
    if (!document.getElementById("versionHistoryDrawer")) return; // closed before this resolved
    if (listEl) listEl.innerHTML = renderVersionHistoryItems_(adminList, true);
    wireVersionHistoryAdminToggles_(listEl);
  } catch (err) {
    // Admin fetch failing shouldn't take away the list the manager already
    // sees - leave the public version up, just no toggles this time.
  }
}

function wireVersionHistoryAdminToggles_(listEl) {
  if (!listEl) return;
  listEl.querySelectorAll(".history-item-visible-toggle").forEach((toggle) => {
    toggle.addEventListener("change", () => {
      const version = toggle.dataset.version;
      setReleaseNoteVisible_(version, toggle.checked, toggle);
    });
  });
}

async function sendAnnouncement_() {
  const status = document.getElementById("announceFormStatus");
  const titleInput = document.getElementById("announceTitleInput");
  const messageInput = document.getElementById("announceMessageInput");
  const sendBtn = document.getElementById("sendAnnounceBtn");
  if (!titleInput || !messageInput) return;

  const title = titleInput.value.trim();
  const message = messageInput.value.trim();

  if (!title || !message) {
    if (status) status.textContent = "Title and message are both required.";
    return;
  }

  if (sendBtn) sendBtn.disabled = true;
  if (status) status.textContent = "Sending...";

  try {
    await api("sendAnnouncement", {
      manager: state.manager,
      pin: state.pin,
      title,
      message
    });

    titleInput.value = "";
    messageInput.value = "";
    if (status) status.textContent = "Announcement sent.";
  } catch (err) {
    if (status) status.textContent = "Could not send: " + (err.message || err);
  } finally {
    if (sendBtn) sendBtn.disabled = false;
  }
}

loginPinInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") login();
});

window.addEventListener("focus", () => {
  if (state.loggedIn && (state.currentTab === "trash" || state.currentTab === "home")) refreshData(true);
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && state.loggedIn && (state.currentTab === "trash" || state.currentTab === "home")) refreshData(true);
});

document.addEventListener("click", (e) => {
  const voteBtn = e.target.closest(".rule-vote-btn");
  if (voteBtn && !voteBtn.disabled) {
    const widget = voteBtn.closest(".rule-vote-widget");
    if (widget) selectRuleVotePending_(widget, voteBtn.dataset.vote);
    return;
  }
  const submitBtn = e.target.closest(".rule-vote-submit-btn");
  if (submitBtn) {
    const widget = submitBtn.closest(".rule-vote-widget");
    if (widget) castRuleVote_(widget);
    return;
  }
  if (e.target.closest("#ruleChangesLinkBtn")) {
    openRuleChangesDrawer_();
  }
});

init();

async function init() {
  updateClearSavedVisibility();

  if (hasSavedLogin) {
    setLoginBusy(true, randomLoadingLine());
    await login(true);
    return;
  }

  const cachedManagers = state.appData?.managers || [];
  if (cachedManagers.length) {
    renderLoginManagers();
    setLoginStatus("Ready. Pick your team and enter PIN.");
  } else {
    setLoginStatus("Loading teams…", "loading");
  }

  try {
    await loadLoginBootstrap();
    renderLoginManagers();
    setLoginStatus("Ready. Pick your team and enter PIN.");
  } catch (error) {
    if (cachedManagers.length) {
      setLoginStatus("Using saved team list. Enter PIN.");
    } else {
      setLoginStatus("Could not load teams: " + error.message);
    }
  }
}

async function login(isAutoLogin = false) {
  const manager = isAutoLogin ? state.manager : loginManagerSelect.value;
  const pin = isAutoLogin ? state.pin : loginPinInput.value.trim();

  if (!manager || !pin) {
    setLoginStatus("Select team and enter PIN.", "error");
    return;
  }

  setLoginBusy(true, isAutoLogin ? randomLoadingLine() : "Checking team PIN...");

  try {
    const response = await api("managerLogin", { manager, pin });
    const result = response.data || {};

    if (!result.ok) {
      if (isAutoLogin) {
        clearSaved(false);
        setLoginBusy(false);
        renderLoginManagers();
        setLoginStatus("Saved login expired. Login again.", "error");

        loadLoginBootstrap()
          .then(() => renderLoginManagers())
          .catch(() => {});
      } else {
        setLoginBusy(false);
        setLoginStatus(result.message || "Invalid manager/PIN combo.", "error");
      }
      return;
    }

    state.loggedIn = true;
    state.manager = result.manager || manager;

    const bootstrapManager = Array.isArray(state.loginBootstrap?.managers)
      ? state.loginBootstrap.managers.find((m) => m.manager === state.manager)
      : null;

    state.teamName = cleanTeamName(bootstrapManager) || result.teamName || "";
    state.role = result.role || "";
    state.pin = pin;

    localStorage.setItem("managerName", state.manager);
    localStorage.setItem("managerPin", state.pin);
    localStorage.setItem("teamName", state.teamName);

    tagOneSignalDevice_(state.manager);
    loadMyRuleVotes_();

    loginScreen.classList.add("hidden");
    setLoginBusy(false);
    appScreen.classList.remove("hidden");

    if (state.appData) {
      renderApp();
    } else {
      renderAuthenticatedShell();
    }

    startAutoRefresh();

    // Full app data loads after authentication so it cannot block the login path.
    refreshData(true);
  } catch (error) {
    setLoginBusy(false);
    setLoginStatus("Login failed: " + error.message, "error");
  }
}

function clearSaved(showStatus = true) {
  localStorage.removeItem("managerName");
  localStorage.removeItem("managerPin");
  localStorage.removeItem("teamName");
  state.manager = "";
  state.pin = "";
  state.teamName = "";
  state.role = "";
  state.loggedIn = false;
  loginPinInput.value = "";
  setLoginBusy(false);
  updateClearSavedVisibility();
  if (showStatus) setLoginStatus("Saved login cleared.");
}

function logout() {
  untagOneSignalDevice_();
  clearSaved(false);
  closeHelpDeskDrawer_();
  appScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  showTab("home");
  renderLoginManagers();
  updateClearSavedVisibility();
  setLoginStatus("Logged out. Select team and enter PIN.");
}

async function loadLoginBootstrap() {
  const response = await api("getLoginBootstrap");
  const bootstrap = response.data || {};

  if (!Array.isArray(bootstrap.managers)) {
    throw new Error("Invalid login bootstrap");
  }

  state.loginBootstrap = bootstrap;
  return bootstrap;
}

async function loadData() {
  const response = await api("getAppData");
  const data = response.data;

  if (!data || typeof data !== "object") {
    throw new Error("Invalid app data");
  }

  state.appData = data;
  syncLiveTeamNameFromAppData(data);
  state.lastUpdatedAt = new Date();
  cacheAppData(data);
  return data;
}

function readCachedAppData() {
  try {
    const raw = localStorage.getItem(APP_DATA_CACHE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (error) {
    try {
      localStorage.removeItem(APP_DATA_CACHE_KEY);
    } catch (_) {}
    return null;
  }
}

function readCachedAppDataTime() {
  try {
    const raw = localStorage.getItem(APP_DATA_CACHE_TIME_KEY);
    const time = raw ? Number(raw) : NaN;
    return Number.isFinite(time) ? new Date(time) : null;
  } catch (_) {
    return null;
  }
}

function cacheAppData(data) {
  try {
    localStorage.setItem(APP_DATA_CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(APP_DATA_CACHE_TIME_KEY, String(Date.now()));
  } catch (_) {
    // Cache failure must never block the live app.
  }
}

async function refreshData(silent = false) {
  if (!state.loggedIn || state.refreshDataLoading) return;

  state.refreshDataLoading = true;
  const trashStatus = document.getElementById("feedStatus");
  const lastUpdatedText = document.getElementById("lastUpdatedText");
  const shouldShowRefreshState = !silent;

  if (shouldShowRefreshState) {
    setRefreshButtonsState("Refreshing...", true);
  }
  if (shouldShowRefreshState && trashStatus && state.currentTab === "trash") {
    trashStatus.textContent = "Refreshing...";
  }
  if (shouldShowRefreshState && lastUpdatedText) {
    lastUpdatedText.textContent = "Refreshing league data…";
  }

  try {
    await loadData();
    renderApp();

    if (shouldShowRefreshState) {
      flashRefreshButtonsState("Updated");
    }
    if (shouldShowRefreshState && trashStatus && state.currentTab === "trash") {
      trashStatus.textContent = "Updated.";
      setTimeout(() => {
        if (trashStatus.textContent === "Updated.") trashStatus.textContent = "";
      }, 1200);
    }
  } catch (error) {
    if (trashStatus && state.currentTab === "trash") {
      trashStatus.textContent = "Refresh failed: " + error.message;
    }
    if (lastUpdatedText) {
      lastUpdatedText.textContent = "Refresh failed";
    }
    if (shouldShowRefreshState) {
      flashRefreshButtonsState("Try again");
    }
  } finally {
    state.refreshDataLoading = false;
  }
}

function getRefreshButtons_() {
  return [document.getElementById("refreshTrashBtn")].filter(Boolean);
}

function setRefreshButtonsState(label, isDisabled) {
  clearTimeout(state.refreshStatusTimer);

  getRefreshButtons_().forEach((button) => {
    if (!button.dataset.defaultLabel) {
      button.dataset.defaultLabel = button.textContent;
    }
    button.textContent = label;
    button.disabled = isDisabled;
  });
}

function flashRefreshButtonsState(label) {
  setRefreshButtonsState(label, false);
  state.refreshStatusTimer = setTimeout(() => {
    getRefreshButtons_().forEach((button) => {
      button.textContent = button.dataset.defaultLabel || "Refresh";
      button.disabled = false;
    });
  }, 1200);
}

function renderLoginManagers() {
  const managers = Array.isArray(state.loginBootstrap?.managers)
    ? state.loginBootstrap.managers
    : (state.appData?.managers || []);
  loginManagerSelect.innerHTML = `<option value="">Select team</option>`;

  const teamCounts = managers.reduce((acc, m) => {
    const team = cleanTeamName(m);
    if (team) acc[team] = (acc[team] || 0) + 1;
    return acc;
  }, {});

  managers.forEach((m) => {
    const option = document.createElement("option");
    const team = cleanTeamName(m);
    option.value = m.manager;

    // Duplicate team names need manager shown, or Top Dog co-managers cannot tell which PIN belongs to which login.
    option.textContent = team
      ? (teamCounts[team] > 1 ? `${team} — ${m.manager}` : team)
      : m.manager;

    loginManagerSelect.appendChild(option);
  });

  if (state.manager) loginManagerSelect.value = state.manager;
}

function renderAuthenticatedShell() {
  const brandTitle = document.getElementById("brandTitle");
  if (brandTitle) brandTitle.textContent = state.teamName || "League HQ";

  const managerLine = document.getElementById("managerLine");
  if (managerLine) {
    managerLine.textContent = state.manager
      ? `Manager: ${state.manager}`
      : "League data connected";
  }

  updateLastUpdatedText();
}

function renderApp() {
  const data = state.appData || {};
  const settings = data.settings || {};
  const title = state.teamName || settings.appName || "2B1C FFL";

  const brandTitle = document.getElementById("brandTitle");
  if (brandTitle) brandTitle.textContent = title;

  document.getElementById("managerLine").textContent = state.manager
    ? `Manager: ${state.manager}`
    : "League data connected";

  const emojiList = Array.isArray(settings.reactionEmojis) ? settings.reactionEmojis : null;
  state.reactionEmojis = emojiList && emojiList.length ? emojiList : DEFAULT_REACTION_EMOJIS;

  updateLastUpdatedText();
  renderHome(settings);
  renderCommissionerDesk_(data.activePoll || null);
  applySpotlight_(settings.spotlightCard || "none", Boolean(data.activePoll && data.activePoll.id));
  state.spotlightCard = settings.spotlightCard || "none";
  renderSpotlightControl_(settings.spotlightCard || "none");
  renderRules(data.rules || data.ruleSettings || []);
  renderChampions(data.champions || [], data.leagueHistory || []);
  renderFeed(data.trash || []);
  renderShitShowPreview_(data.trash || []);
  renderShitShowUnreadBanner_(data.trash || []);
  renderCommishNav_(data.activePoll || null);
  renderClosedPolls_(data.closedPolls || []);
  renderDuesStatus_(data.managers || []);
  populateTeamSelect_();
  HOME_CARD_IDS.forEach((id) => applyCardCollapseState_(id, { defaultCollapsed: id === "hotSheetCard" }));
  COMMISH_CARD_IDS.forEach((id) => applyCardCollapseState_(id, { defaultCollapsed: false }));
  applyDeskDefaultCollapse_();
  maybeRefreshEspnDashboard_();
}

// renderApp runs on every 25s league-data tick, focus and tab switch; ESPN
// only needs a re-pull every ESPN_REFRESH_MS. Past weeks being browsed are
// final, so they are not re-pulled at all once shown.
function maybeRefreshEspnDashboard_() {
  const loadedAt = state.espnDashboardLoadedAt ? state.espnDashboardLoadedAt.getTime() : 0;
  if (!loadedAt) return loadEspnDashboard();
  if (document.hidden) return;
  if (state.viewingWeek && state.viewingWeek < state.liveWeek) return;
  if (Date.now() - loadedAt >= ESPN_REFRESH_MS) loadEspnDashboard();
}

function setEspnErrorBanner_(show) {
  document.getElementById("espnErrorBanner")?.classList.toggle("hidden", !show);
}

function renderCommishNav_(activePoll) {
  // Commish is reached through Settings > Commish Tools now, not the bottom
  // nav - the nav button stays permanently hidden (DOM left in place in
  // case we ever want it back, just never shown).

  const activeBlock = document.getElementById("commishActivePollBlock");
  const createBlock = document.getElementById("commishCreatePollBlock");
  const questionEl = document.getElementById("commishActivePollQuestion");
  if (!activeBlock || !createBlock || !questionEl) return;

  if (activePoll && activePoll.id) {
    activeBlock.classList.remove("hidden");
    createBlock.classList.add("hidden");
    questionEl.textContent = activePoll.question || "";
  } else {
    activeBlock.classList.add("hidden");
    createBlock.classList.remove("hidden");
    questionEl.textContent = "";
  }
}

function renderClosedPolls_(closedPolls) {
  const block = document.getElementById("commishPastPollsBlock");
  const list = document.getElementById("commishPastPollsList");
  if (!block || !list) return;

  if (!Array.isArray(closedPolls) || !closedPolls.length) {
    block.classList.add("hidden");
    list.innerHTML = "";
    return;
  }

  block.classList.remove("hidden");
  list.innerHTML = "";

  closedPolls.forEach((poll) => {
    const options = Array.isArray(poll.options) ? poll.options : [];
    const total = options.reduce((sum, opt) => sum + (Number(opt.count) || 0), 0);

    const details = document.createElement("details");
    details.className = "past-poll-row";

    const summary = document.createElement("summary");
    summary.textContent = poll.question || "Poll";
    details.appendChild(summary);

    const resultsWrap = document.createElement("div");
    resultsWrap.className = "past-poll-results";
    options.forEach((opt) => {
      const count = Number(opt.count) || 0;
      const pct = total ? Math.round((count / total) * 100) : 0;
      const row = document.createElement("div");
      row.className = "past-poll-option";
      row.innerHTML = `<span>${escapeHtml(opt.label || opt.value || "")}</span><span class="muted">${pct}% · ${count} vote${count === 1 ? "" : "s"}</span>`;
      resultsWrap.appendChild(row);
    });
    details.appendChild(resultsWrap);

    list.appendChild(details);
  });
}

function populateTeamSelect_() {
  const select = document.getElementById("newManagerTeamSelect");
  if (!select) return;

  const teams = Array.from(
    new Set((state.appData?.managers || []).map((m) => m.teamName).filter(Boolean))
  ).sort();

  const current = select.value;
  select.innerHTML = `<option value="">Select team...</option>` +
    teams.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("");
  if (teams.includes(current)) select.value = current;
}

async function loadManagersAdmin_() {
  if (!isCommissioner_()) return;
  const list = document.getElementById("commishManagersList");

  try {
    const res = await api("getManagersAdmin", { manager: state.manager, pin: state.pin });
    state.managersAdmin = res.data || [];
    renderCommishManagers_(state.managersAdmin);
  } catch (err) {
    if (list) list.innerHTML = `<p class="muted">Could not load manager info: ${escapeHtml(err.message || String(err))}</p>`;
  }
}

function renderCommishManagers_(managers) {
  const list = document.getElementById("commishManagersList");
  if (!list) return;

  if (!Array.isArray(managers) || !managers.length) {
    list.innerHTML = `<p class="muted">No managers found.</p>`;
    return;
  }

  list.innerHTML = "";
  managers.forEach((m) => {
    const row = document.createElement("div");
    row.className = "manager-admin-row";
    const lastLoginText = m.lastLogin ? `Last login: ${escapeHtml(m.lastLogin)}` : "Never logged in";
    row.innerHTML = `
      <div class="manager-admin-info">
        <b>${escapeHtml(m.manager)}</b>
        <span class="muted">${escapeHtml(m.teamName || "")}</span>
        <span class="manager-admin-stats">${lastLoginText} · ${m.loginCount || 0} logins · ${m.postCount || 0} posts · ${m.voteCount || 0} votes</span>
      </div>
      <div class="manager-admin-paid-cell">
        <span class="manager-admin-col-label">Paid</span>
        <label class="notif-toggle-switch manager-admin-paid-toggle" title="Paid dues">
          <input type="checkbox" class="manager-admin-paid" ${m.paid ? "checked" : ""}>
          <span class="notif-toggle-slider"></span>
        </label>
      </div>
      <input type="text" inputmode="numeric" maxlength="12" class="manager-admin-pin" value="${escapeHtml(m.pin || "")}">
      <button type="button" class="secondary-btn compact-btn manager-admin-save">Save</button>
    `;

    const input = row.querySelector(".manager-admin-pin");
    const saveBtn = row.querySelector(".manager-admin-save");
    const paidToggle = row.querySelector(".manager-admin-paid");
    saveBtn.addEventListener("click", () => saveManagerPin_(m.manager, input, saveBtn));
    paidToggle.addEventListener("change", () => saveManagerPaid_(m.manager, paidToggle));
    list.appendChild(row);
  });
}

async function saveManagerPaid_(targetManager, toggle) {
  const paid = toggle.checked;
  toggle.disabled = true;
  try {
    await api("setManagerPaid", { manager: state.manager, pin: state.pin, targetManager, paid: paid ? "TRUE" : "FALSE" });
    // Keep the public Who's Paid list in sync without waiting for the next
    // full refresh - update state.appData in place and re-render it.
    const managers = state.appData?.managers || [];
    const target = managers.find((x) => x.manager === targetManager);
    if (target) target.paid = paid;
    renderDuesStatus_(managers);
  } catch (err) {
    toggle.checked = !paid;
    alert("Could not update paid status: " + (err.message || err));
  } finally {
    toggle.disabled = false;
  }
}

function renderDuesStatus_(managers) {
  const list = document.getElementById("duesStatusList");
  if (!list) return;

  if (!Array.isArray(managers) || !managers.length) {
    list.innerHTML = `<p class="muted">No managers found.</p>`;
    return;
  }

  // One $100 buy-in per TEAM, not per manager - a co-managed team (two
  // Manager/Co-Manager rows, same TeamName) still owes exactly one payment,
  // so this groups by team for display. Doesn't matter which manager's row
  // gets toggled paid in Commish Tools - if either one is marked paid, the
  // whole team shows paid here.
  const byTeam = new Map();
  managers.forEach((m) => {
    const team = String(m.teamName || "").trim() || String(m.manager || "Unknown Team");
    if (!byTeam.has(team)) byTeam.set(team, { teamName: team, managerNames: [], paid: false });
    const entry = byTeam.get(team);
    if (m.manager) entry.managerNames.push(m.manager);
    if (m.paid) entry.paid = true;
  });

  // Unpaid first - that's the point of a public dues list.
  const teams = [...byTeam.values()].sort((a, b) => Number(a.paid) - Number(b.paid));

  list.innerHTML = teams.map((t) => `
    <div class="dues-status-row">
      <div class="dues-status-info">
        <b>${escapeHtml(t.teamName)}</b>
        <span class="muted">${escapeHtml(t.managerNames.join(" & "))}</span>
      </div>
      <span class="dues-status-badge ${t.paid ? "dues-paid" : "dues-unpaid"}">${t.paid ? "✓ Paid" : "Unpaid"}</span>
    </div>
  `).join("");
}

async function saveManagerPin_(targetManager, input, saveBtn) {
  const newPin = input.value.trim();
  if (!newPin) return;

  const originalLabel = saveBtn.textContent;
  saveBtn.disabled = true;
  saveBtn.textContent = "Saving...";

  try {
    await api("updateManagerPin", { manager: state.manager, pin: state.pin, targetManager, newPin });
    saveBtn.textContent = "Saved";
    setTimeout(() => {
      saveBtn.textContent = originalLabel;
    }, 1500);
  } catch (err) {
    window.alert("Could not update PIN: " + (err.message || err));
    saveBtn.textContent = originalLabel;
  } finally {
    saveBtn.disabled = false;
  }
}

async function addManager_() {
  const teamSelect = document.getElementById("newManagerTeamSelect");
  const nameInput = document.getElementById("newManagerNameInput");
  const pinInput = document.getElementById("newManagerPinInput");
  const phoneInput = document.getElementById("newManagerPhoneInput");
  const status = document.getElementById("managerFormStatus");
  const addBtn = document.getElementById("addManagerBtn");
  if (!teamSelect || !nameInput || !pinInput) return;

  const teamName = teamSelect.value;
  const newManagerName = nameInput.value.trim();
  const newPin = pinInput.value.trim();
  const newPhone = (phoneInput?.value || "").trim();

  if (!teamName || !newManagerName || !newPin) {
    if (status) status.textContent = "Team, name, and PIN are all required.";
    return;
  }

  if (addBtn) addBtn.disabled = true;
  if (status) status.textContent = "Adding manager...";

  try {
    await api("addManager", { manager: state.manager, pin: state.pin, teamName, newManagerName, newPin, newPhone });
    nameInput.value = "";
    pinInput.value = "";
    if (phoneInput) phoneInput.value = "";
    if (status) status.textContent = "Manager added.";
    await loadManagersAdmin_();
    await refreshData(true);
  } catch (err) {
    if (status) status.textContent = "Could not add manager: " + (err.message || err);
  } finally {
    if (addBtn) addBtn.disabled = false;
  }
}

function isCommissioner_() {
  return String(state.role || "").trim().toLowerCase() === "commissioner";
}

async function setReleaseNoteVisible_(version, visible, toggleEl) {
  if (toggleEl) toggleEl.disabled = true;

  try {
    await api("setReleaseNoteVisible", { manager: state.manager, pin: state.pin, version, visible: visible ? "TRUE" : "FALSE" });
    await refreshData(true);
  } catch (err) {
    window.alert("Could not update release note: " + (err.message || err));
    if (toggleEl) toggleEl.checked = !visible;
  } finally {
    if (toggleEl) toggleEl.disabled = false;
  }
}

function cardCollapseKey_(cardId) {
  const managerKey = state.manager || "shared";
  return `${CARD_COLLAPSE_KEY_PREFIX}:${managerKey}:${cardId}`;
}

function isCardCollapsed_(cardId, defaultCollapsed) {
  try {
    const stored = localStorage.getItem(cardCollapseKey_(cardId));
    if (stored === "1") return true;
    if (stored === "0") return false;
  } catch (_) {
    // fall through to default
  }
  return Boolean(defaultCollapsed);
}

function setCardCollapsed_(cardId, collapsed) {
  try {
    localStorage.setItem(cardCollapseKey_(cardId), collapsed ? "1" : "0");
  } catch (_) {
    // Best-effort only - card just won't remember state.
  }
}

function applyCardCollapseState_(cardId, options) {
  const defaultCollapsed = (options && typeof options === "object") ? options.defaultCollapsed : false;
  const card = document.getElementById(cardId);
  const head = document.querySelector(`.card-head-toggle[data-card-id="${cssEscape_(cardId)}"]`);
  if (!card || !head) return;

  const collapsed = isCardCollapsed_(cardId, defaultCollapsed);
  card.classList.toggle("collapsed", collapsed);
  head.setAttribute("aria-expanded", collapsed ? "false" : "true");
}

function toggleCardCollapse_(cardId) {
  if (!cardId) return;
  const card = document.getElementById(cardId);
  const currentlyCollapsed = card ? card.classList.contains("collapsed") : isCardCollapsed_(cardId);
  setCardCollapsed_(cardId, !currentlyCollapsed);
  applyCardCollapseState_(cardId);
}

function renderHome(settings) {
  const draftDate = settings.draftDate || "September 3, 2026";
  const draftTime = settings.draftTime || "7:00 PM";
  const draftLocation = settings.draftLocation || "TBD";
  const buyIn = settings.buyIn || "$100";
  const payouts = settings.payouts || "1st $800 / 2nd $300 / 3rd $100";

  document.getElementById("draftDateText").textContent = draftDate;
  document.getElementById("draftTimeText").textContent = draftTime;
  document.getElementById("draftLocationText").textContent = draftLocation;
  document.getElementById("buyInText").textContent = buyIn;
  document.getElementById("payoutsText").textContent = payouts;
  // Tap-to-pay links, not QR - on a phone (the normal case here) a QR
  // code is useless since you can't scan your own screen. venmoUsername/
  // cashAppTag are optional Settings-sheet overrides; fall back to Will's
  // real handles hardcoded here so this works with zero Sheet setup.
  const venmoUsername = String(settings.venmoUsername || "wrsorensen").trim().replace(/^@/, "");
  const cashAppTag = String(settings.cashAppTag || "wrsorensen").trim().replace(/^\$/, "");

  const venmoBtn = document.getElementById("venmoPayBtn");
  if (venmoBtn) venmoBtn.href = `https://venmo.com/u/${encodeURIComponent(venmoUsername)}`;
  const venmoHandle = document.getElementById("venmoHandleText");
  if (venmoHandle) venmoHandle.textContent = `@${venmoUsername}`;

  const cashAppBtn = document.getElementById("cashAppPayBtn");
  if (cashAppBtn) cashAppBtn.href = `https://cash.app/$${encodeURIComponent(cashAppTag)}`;
  const cashAppHandle = document.getElementById("cashAppHandleText");
  if (cashAppHandle) cashAppHandle.textContent = `$${cashAppTag}`;

  const espnBtn = document.getElementById("espnBtn");
  if (settings.espnUrl) {
    espnBtn.onclick = () => window.open(settings.espnUrl, "_blank", "noopener");
  }

  updateDraftCentralStatus_(draftDate, draftTime);
}

function pollVoteKey_(pollId) {
  const managerKey = state.manager || "shared";
  return `2b1cPollVote:${managerKey}:${pollId}`;
}

function getMyPollVote_(pollId) {
  try {
    return localStorage.getItem(pollVoteKey_(pollId)) || "";
  } catch (_) {
    return "";
  }
}

function setMyPollVote_(pollId, choice) {
  try {
    localStorage.setItem(pollVoteKey_(pollId), choice);
  } catch (_) {
    // Local vote memory is nice-to-have only.
  }
}

function renderCommissionerDesk_(poll) {
  const defaultBlock = document.getElementById("commissionerDeskDefault");
  const pollBody = document.getElementById("pollBody");
  const pollStatus = document.getElementById("pollStatus");
  const titleEl = document.getElementById("commissionerDeskTitle");
  const card = document.getElementById("commissionerDeskCard");
  if (!defaultBlock || !pollBody || !pollStatus || !titleEl || !card) return;

  if (!poll || !poll.id) {
    defaultBlock.classList.remove("hidden");
    pollBody.classList.add("hidden");
    pollStatus.classList.add("hidden");
    pollBody.innerHTML = "";
    titleEl.textContent = "2026 Preseason Focus";
    return;
  }

  defaultBlock.classList.add("hidden");
  pollBody.classList.remove("hidden");
  pollStatus.classList.add("hidden");
  titleEl.textContent = poll.question || "Manager Poll";

  const myVote = getMyPollVote_(poll.id);
  const options = Array.isArray(poll.options) ? poll.options : [];
  const totalVotes = options.reduce((sum, opt) => sum + (Number(opt.count) || 0), 0);

  pollBody.innerHTML = "";
  options.forEach((opt) => {
    const count = Number(opt.count) || 0;
    const pct = totalVotes ? Math.round((count / totalVotes) * 100) : 0;
    const picked = myVote && myVote === opt.value;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "poll-option-btn" + (picked ? " picked" : "");
    btn.innerHTML = `
      <span class="poll-option-fill" style="width:${pct}%"></span>
      <span class="poll-option-label">${escapeHtml(opt.label || opt.value || "")}</span>
      <span class="poll-option-count">${pct}% · ${count} vote${count === 1 ? "" : "s"}</span>
    `;
    btn.addEventListener("click", () => castPollVote_(poll.id, opt.value));
    pollBody.appendChild(btn);
  });
}

// Natural order of the cards that live in Commish by default, used to put
// them back in place after any of them has been spotlighted onto Home.
const COMMISH_HOME_ORDER = ["commishAnnounceCard", "commishPollsCard", "commishManagersCard", "commissionerDeskCard", "draftCentralCard"];

function restoreCommishOrder_() {
  const commishSection = document.getElementById("commish");
  if (!commishSection) return;
  COMMISH_HOME_ORDER.forEach((id) => {
    const el = document.getElementById(id);
    if (el) commishSection.appendChild(el);
  });
}

// Commissioner Desk is collapsed by default while it's sitting in the
// Commish tab (it's the least-used card), but must always show fully
// expanded when it's spotlighted onto Home - e.g. so people can see/vote
// on an active poll. Call this after any DOM move so the collapse state
// matches wherever the card currently lives.
function applyDeskDefaultCollapse_() {
  const card = document.getElementById("commissionerDeskCard");
  if (!card) return;
  const inCommishTab = card.parentElement && card.parentElement.id === "commish";
  if (inCommishTab) {
    applyCardCollapseState_("commissionerDeskCard", { defaultCollapsed: true });
  } else {
    card.classList.remove("collapsed");
  }
}

function spotlightCardToTop_(cardId) {
  const card = document.getElementById(cardId);
  const grid = document.querySelector(".dashboard-grid");
  if (!card || !grid || !grid.parentNode) return;
  grid.parentNode.insertBefore(card, grid);
  card.classList.remove("collapsed");
}

// Decides which card(s), if any, get pulled out of Commish and featured at
// the top of Home. An active poll always surfaces Commissioner Desk (people
// need to be able to vote); the commissioner's manual spotlight pick is
// layered on top of that.
function applySpotlight_(spotlightValue, hasActivePoll) {
  restoreCommishOrder_();

  if (hasActivePoll || spotlightValue === "commissionerDesk") {
    spotlightCardToTop_("commissionerDeskCard");
  }
  if (spotlightValue === "draftCentral") {
    spotlightCardToTop_("draftCentralCard");
  }
  applyDeskDefaultCollapse_();
  updateHotSheetVisibility_(spotlightValue);
}

// Commish tab menu/focus toggle. Deliberately does NOT move cards in the
// DOM (no reparenting) - it only toggles a class - because
// restoreCommishOrder_/spotlightCardToTop_ above already reparent
// commissionerDeskCard/draftCentralCard onto Home on every refresh, and a
// second reparenting scheme here would fight that one. Cards keep their
// real ids/listeners exactly as before; this just shows/hides them.
function openCommishTool_(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;
  document.querySelectorAll(".commish-tool-card.commish-tool-active").forEach((el) => {
    el.classList.remove("commish-tool-active");
  });
  card.classList.add("commish-tool-active");
  document.getElementById("commishToolMenu")?.classList.add("hidden");
  document.getElementById("commishToolBack")?.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeCommishTool_() {
  document.querySelectorAll(".commish-tool-card.commish-tool-active").forEach((el) => {
    el.classList.remove("commish-tool-active");
  });
  document.getElementById("commishToolMenu")?.classList.remove("hidden");
  document.getElementById("commishToolBack")?.classList.add("hidden");
}

document.querySelectorAll("#commishToolMenu [data-commish-card]").forEach((btn) => {
  btn.addEventListener("click", () => openCommishTool_(btn.dataset.commishCard));
});
document.getElementById("commishToolBackBtn")?.addEventListener("click", closeCommishTool_);

// Hot Sheet auto-shows Tuesday 12:00 AM through Thursday 12:00 PM (local
// time) - the window when last week's results are freshest and next week's
// games haven't buried them yet. The commissioner can also force it to show
// any time via the Dashboard Spotlight dropdown.
function isHotSheetWindowActive_() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday ... 6 = Saturday
  if (day === 2 || day === 3) return true; // all of Tue/Wed
  if (day === 4) return now.getHours() < 12; // Thursday before noon
  return false;
}

function updateHotSheetVisibility_(spotlightValue) {
  const card = document.getElementById("hotSheetCard");
  if (!card) return;
  // Also auto-show when browsing a completed past week via the Scoreboard
  // week-picker, regardless of the Tue-Thu clock window - that week's
  // recap belongs with that week's view, not just the "last week" default.
  const viewingPastWeek = Number.isFinite(state.viewingWeek) && state.viewingWeek < state.liveWeek;
  const shouldShow = isHotSheetWindowActive_() || spotlightValue === "hotSheet" || viewingPastWeek;
  card.classList.toggle("hidden", !shouldShow);
}

async function castPollVote_(pollId, choice) {
  if (!pollId || !choice) return;

  // Optimistic UI: adjust the tally shown right now (move my prior vote's
  // count off, add it to the new choice) so the tap feels instant, then
  // reconcile with the server's real tally.
  const poll = state.appData?.activePoll;
  const priorChoice = getMyPollVote_(pollId);
  if (poll && poll.id === pollId && Array.isArray(poll.options)) {
    poll.options.forEach((opt) => {
      if (opt.value === priorChoice && priorChoice !== choice) opt.count = Math.max(0, (Number(opt.count) || 0) - 1);
      if (opt.value === choice && priorChoice !== choice) opt.count = (Number(opt.count) || 0) + 1;
    });
    setMyPollVote_(pollId, choice);
    renderCommissionerDesk_(poll);
  } else {
    setMyPollVote_(pollId, choice);
  }

  try {
    await api("castPollVote", { manager: state.manager, pin: state.pin, pollId, choice });
    await refreshData(true);
  } catch (err) {
    window.alert("Could not cast vote: " + (err.message || err));
    await refreshData(true);
  }
}

async function createPoll_() {
  const status = document.getElementById("pollFormStatus");
  const questionInput = document.getElementById("pollQuestionInput");
  const opt1Input = document.getElementById("pollOption1Input");
  const opt2Input = document.getElementById("pollOption2Input");
  const opt3Input = document.getElementById("pollOption3Input");
  const opt4Input = document.getElementById("pollOption4Input");
  const createBtn = document.getElementById("createPollBtn");
  if (!questionInput || !opt1Input || !opt2Input) return;

  const question = questionInput.value.trim();
  const option1 = opt1Input.value.trim();
  const option2 = opt2Input.value.trim();
  const option3 = opt3Input.value.trim();
  const option4 = opt4Input.value.trim();

  if (!question || !option1 || !option2) {
    if (status) status.textContent = "Question and at least 2 options are required.";
    return;
  }

  if (createBtn) createBtn.disabled = true;
  if (status) status.textContent = "Creating poll...";

  try {
    await api("createPoll", {
      manager: state.manager,
      pin: state.pin,
      question,
      option1,
      option2,
      option3,
      option4
    });

    questionInput.value = "";
    opt1Input.value = "";
    opt2Input.value = "";
    opt3Input.value = "";
    opt4Input.value = "";
    if (status) status.textContent = "Poll created and live on Home.";
    await refreshData(true);
  } catch (err) {
    if (status) status.textContent = "Could not create poll: " + (err.message || err);
  } finally {
    if (createBtn) createBtn.disabled = false;
  }
}

async function closeActivePoll_() {
  const poll = state.appData?.activePoll;
  if (!poll || !poll.id) return;

  const confirmed = window.confirm("Close this poll? It will move off Home and stop accepting votes.");
  if (!confirmed) return;

  const closeBtn = document.getElementById("closePollBtn");
  if (closeBtn) closeBtn.disabled = true;

  try {
    await api("closePoll", { manager: state.manager, pin: state.pin, pollId: poll.id });
    await refreshData(true);
  } catch (err) {
    window.alert("Could not close poll: " + (err.message || err));
  } finally {
    if (closeBtn) closeBtn.disabled = false;
  }
}

function parseDraftDateTime_(dateStr, timeStr) {
  if (!dateStr) return null;

  const combined = timeStr ? `${dateStr} ${timeStr}` : dateStr;
  const combinedParsed = new Date(combined);
  if (!isNaN(combinedParsed.getTime())) return combinedParsed;

  const dateOnlyParsed = new Date(dateStr);
  return isNaN(dateOnlyParsed.getTime()) ? null : dateOnlyParsed;
}

function updateDraftCentralStatus_(draftDate, draftTime) {
  const chip = document.getElementById("draftStatusChip");
  const draftMoment = parseDraftDateTime_(draftDate, draftTime);
  const isPast = Boolean(draftMoment && draftMoment.getTime() < Date.now());

  if (chip) chip.classList.toggle("hidden", !isPast);

  applyCardCollapseState_("draftCentralCard", { defaultCollapsed: isPast });
}

async function loadEspnDashboard() {
  if (!state.loggedIn || state.espnDashboardLoading) return;

  state.espnDashboardLoading = true;
  setScoreboardStatus("Syncing", false);
  setStandingsStatus("Syncing", false);
  setEspnSyncText("ESPN syncing...");

  const [settingsResult, standingsResult] = await Promise.allSettled([
    api("espnSettings"),
    api("espnStandings")
  ]);

  let espnSettings = {};
  const settingsOk = settingsResult.status === "fulfilled";
  if (settingsOk) {
    espnSettings = settingsResult.value || {};
    renderEspnDraftSettings(espnSettings);
    state.espnDivisions = Array.isArray(espnSettings.divisions) ? espnSettings.divisions : [];
  } else {
    renderEspnDraftSettingsError(settingsResult.reason || new Error("Settings failed"));
  }

  // If settings failed, keep the week we already knew instead of falling
  // back to Week 1 (that showed "Week 1 Edition" + a Week 1 scoreboard).
  const espnWeek = Number(espnSettings.currentMatchupPeriod || espnSettings.scoringPeriodId) || 0;
  if (espnWeek) state.liveWeekKnown = true;
  const liveWeek = espnWeek || (state.liveWeekKnown ? Number(state.liveWeek) : 0);
  if (!liveWeek) {
    renderEspnScoreboardError(new Error("Settings failed"));
    if (standingsResult.status === "fulfilled") {
      state.espnStandings = standingsResult.value.standings || [];
      renderEspnStandings(state.espnStandings, 0, state.espnDivisions || []);
    } else {
      renderEspnStandingsError(standingsResult.reason);
    }
    const hotSheetBody = document.getElementById("hotSheetBody");
    if (hotSheetBody) hotSheetBody.innerHTML = `<p class="muted">Couldn't load the Hot Sheet - tap Retry above.</p>`;
    setEspnSyncText("ESPN sync failed");
    setEspnErrorBanner_(true);
    state.espnDashboardLoadedAt = new Date();
    state.espnDashboardLoading = false;
    return;
  }
  state.liveWeek = liveWeek;
  state.currentWeek = liveWeek;
  if (settingsOk) {
    state.totalWeeks = Number(espnSettings.scheduleSettings?.matchupPeriodCount) || null;
    // ESPN's matchupPeriodCount is the regular season only (14 for 2B1C);
    // playoff rounds come after it. regularSeasonMatchupPeriodCount isn't
    // sent for this league (confirmed via testEspnPlayoffTiers), so fall back.
    state.regularSeasonWeeks = Number(espnSettings.scheduleSettings?.regularSeasonMatchupPeriodCount) || state.totalWeeks;
    state.playoffTeamCount = Number(espnSettings.scheduleSettings?.playoffTeamCount) || null;
    if (state.regularSeasonWeeks && state.playoffTeamCount > 1) {
      state.totalWeeks = state.regularSeasonWeeks + Math.ceil(Math.log2(state.playoffTeamCount));
    }
  }
  // If the user has a specific week picked, stay on it; otherwise follow live.
  const week = state.viewingWeek || liveWeek;

  const standingsOk = standingsResult.status === "fulfilled";
  if (standingsOk) {
    state.espnStandings = standingsResult.value.standings || [];
    renderEspnStandings(standingsResult.value.standings || [], week, state.espnDivisions || []);
  } else {
    renderEspnStandingsError(standingsResult.reason || new Error("Standings failed"));
  }

  const scoreboardOk = await loadWeekScoreboard_(week);

  // Same rule selectScoreboardWeek_ uses: a past week being browsed keeps
  // showing that week's own Hot Sheet. Without this, the 25s auto-refresh
  // (or any refresh while viewing a past week) silently snapped Hot Sheet
  // back to the live week's recap out from under whoever was reading it -
  // real bug, not just the week-arrows exposing it.
  if (state.viewingWeek && state.viewingWeek < state.liveWeek) {
    await loadHotSheet_(state.viewingWeek);
  } else {
    await loadHotSheet_();
  }

  state.espnDashboardLoadedAt = new Date();

  setEspnErrorBanner_(!(settingsOk && standingsOk && scoreboardOk));

  if (settingsOk && standingsOk && scoreboardOk) {
    setEspnSyncText("ESPN synced");
  } else if (!settingsOk && !standingsOk && !scoreboardOk) {
    setEspnSyncText("ESPN sync failed");
  } else {
    setEspnSyncText("ESPN partially synced - see cards below");
  }

  state.espnDashboardLoading = false;
}

// Loads and renders just the scoreboard for one week, without re-syncing
// settings/standings. Used both by the initial dashboard load and by the
// week picker (so switching weeks doesn't re-hit every endpoint). The old
// per-week "heat check" block that used to live here was retired in favor
// of Hot Sheet, which covers the same ground plus more and doesn't have to
// compete with the live in-progress week's numbers.
async function loadWeekScoreboard_(week) {
  try {
    const scoreboardResponse = await api("espnScoreboard", { week });
    let games = getVisibleScoreboardGames_(scoreboardResponse.scoreboard || [], week);
    if (isPlayoffWeekNumber_(week)) games = await tagPlayoffGames_(week, games);
    renderEspnScoreboard(games, week);
    return true;
  } catch (scoreboardError) {
    renderEspnScoreboardError(scoreboardError);
    return false;
  }
}

// Steps one week at a time via the header arrows (no picker needed for a
// single-week move). selectScoreboardWeek_ already clamps the low end at
// 1; this also clamps the high end against state.totalWeeks when it's
// known, so the "next" arrow can't walk past the end of the season.
function stepScoreboardWeek_(delta) {
  const current = state.viewingWeek || state.liveWeek || 1;
  let target = current + delta;
  if (state.totalWeeks) target = Math.min(target, state.totalWeeks);
  if (target === current) return;
  selectScoreboardWeek_(target);
}

async function selectScoreboardWeek_(week) {
  const clamped = Math.max(1, Number(week) || 1);
  state.viewingWeek = clamped === state.liveWeek ? null : clamped;
  setScoreboardStatus("Syncing", false);
  await loadWeekScoreboard_(clamped);

  // Keep Hot Sheet in sync with whichever week is being browsed: a past
  // completed week shows that week's own recap (outside the normal Tue-Thu
  // window); returning to the live week reverts to the usual "last week"
  // auto-window behavior.
  updateHotSheetVisibility_(state.spotlightCard);
  if (state.viewingWeek && state.viewingWeek < state.liveWeek) {
    await loadHotSheet_(state.viewingWeek);
    autoCollapseHistoricHotSheet_();
  } else {
    await loadHotSheet_();
  }
}

// Historic weeks start the Hot Sheet collapsed - a per-visit nudge, not a
// saved preference, so it: (a) doesn't fight the user if they reopen it
// while still browsing that same week (auto-refresh doesn't re-run this,
// only an actual week change via the arrows/picker does), and (b) doesn't
// touch the live week's own collapse state, which is a real saved
// preference and stays exactly as the user left it.
function autoCollapseHistoricHotSheet_() {
  const card = document.getElementById("hotSheetCard");
  const head = document.querySelector('.card-head-toggle[data-card-id="hotSheetCard"]');
  if (card) card.classList.add("collapsed");
  if (head) head.setAttribute("aria-expanded", "false");
}

function openWeekPicker_() {
  const existing = document.getElementById("weekPicker");
  if (existing) existing.remove();

  const total = state.totalWeeks || Math.max(state.liveWeek, 18);
  const current = state.viewingWeek || state.liveWeek;

  const weeks = [];
  for (let w = 1; w <= total; w++) weeks.push(w);

  const picker = document.createElement("div");
  picker.id = "weekPicker";
  picker.className = "drawer-backdrop week-picker-backdrop";
  picker.innerHTML = `
    <section class="week-picker-panel" role="dialog" aria-modal="true" aria-label="Select week">
      <div class="week-picker-head">
        <h4>Select Week</h4>
        <button class="ghost-btn week-picker-close" type="button" aria-label="Close">&times;</button>
      </div>
      <div class="week-picker-grid">
        ${weeks
          .map((w) => {
            const isLive = w === state.liveWeek;
            const isSelected = w === current;
            const classes = ["week-picker-btn"];
            if (isSelected) classes.push("selected");
            if (isLive) classes.push("live");
            return `<button type="button" class="${classes.join(" ")}" data-week="${w}">Wk ${w}${isLive ? '<span class="week-picker-live-dot" aria-label="Current week"></span>' : ""}</button>`;
          })
          .join("")}
      </div>
    </section>
  `;

  picker.addEventListener("click", (event) => {
    if (event.target === picker) picker.remove();
  });

  document.body.appendChild(picker);
  picker.querySelector(".week-picker-close").addEventListener("click", () => picker.remove());
  picker.querySelectorAll(".week-picker-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const week = Number(btn.dataset.week);
      picker.remove();
      selectScoreboardWeek_(week);
    });
  });
}

function renderEspnDraftSettings(settings) {
  const note = document.getElementById("draftSettingsNote");
  if (!note) return;

  const draft = settings.draftSettings || {};
  const draftType = String(draft.type || "Snake").replace(/_/g, " ").toLowerCase();
  const seconds = Number(draft.timePerSelection || 0);
  const timerText = seconds ? `${seconds} seconds per pick` : "draft timer not loaded";
  note.textContent = `${capitalize_(draftType)} draft - ${timerText} - ESPN settings`;
}

// Groups standings into ESPN's own divisions (divisionId straight from
// ESPN, so this can't drift out of sync with their site) and ranks teams
// within each division by rank (wins/seed, already how the backend sorts
// `standings`) then PF as the tiebreaker. Division order follows ESPN's own
// division list; a team with no matching division (or no division data
// returned at all) falls into an "All Teams" group so standings never
// silently disappear if ESPN's settings call fails to include divisions.
function groupStandingsByDivision_(standings, divisions) {
  const divisionById = {};
  (divisions || []).forEach((d) => {
    if (d && d.id !== null && d.id !== undefined) divisionById[String(d.id)] = d.name || `Division ${d.id}`;
  });

  if (!Object.keys(divisionById).length) {
    return [{ id: null, name: null, teams: standings.slice() }];
  }

  const groups = [];
  const groupById = {};
  Object.keys(divisionById).forEach((id) => {
    const group = { id, name: divisionById[id], teams: [] };
    groupById[id] = group;
    groups.push(group);
  });

  const unassigned = { id: "none", name: "All Teams", teams: [] };

  standings.forEach((team) => {
    const key = team.divisionId !== null && team.divisionId !== undefined ? String(team.divisionId) : null;
    const group = key !== null ? groupById[key] : null;
    (group || unassigned).teams.push(team);
  });

  if (unassigned.teams.length) groups.push(unassigned);
  return groups.filter((g) => g.teams.length);
}

function renderEspnStandings(standings, week, divisions) {
  const rows = document.getElementById("standingsRows");
  if (!rows) return;

  if (!standings.length) {
    rows.innerHTML = `<div><b>?</b><span>No ESPN standings loaded</span><small>Week ${week}</small></div>`;
    setStandingsStatus("No data", false);
    return;
  }

  setStandingsStatus("ESPN live", true);

  const groups = groupStandingsByDivision_(standings, divisions);
  rows.innerHTML = groups.map((group) => `
    ${group.name ? `<div class="standings-division-header">${escapeHtml(group.name)}</div>` : ""}
    ${group.teams.map((team, index) => renderStandingRow_(team, index)).join("")}
  `).join("");
}

// Two-line layout instead of the old single-row "rank | name | stat"
// grid - a long team name + three stats (overall, division, PF) can't all
// fit on one line on a phone without truncating/squeezing, so the name
// gets its own full-width line and the stats get a labeled row below it.
function renderStandingRow_(team, index) {
  const teamLabel = team.teamName || `Team ${team.teamId || index + 1}`;
  const hasDivisionGames =
    Number(team.divisionWins || 0) + Number(team.divisionLosses || 0) + Number(team.divisionTies || 0) > 0;

  return `
    <div class="standing-row-clickable" data-team-id="${escapeHtml(String(team.teamId || ""))}" data-team-name="${escapeHtml(teamLabel)}" role="button" tabindex="0">
      <div class="standing-row-main">
        <b>${index + 1}</b>
        <span>${escapeHtml(teamLabel)}</span>
      </div>
      <div class="standing-row-stats">
        <span class="standing-stat"><small>Record</small>${formatRecord_(team)}</span>
        ${hasDivisionGames ? `<span class="standing-stat"><small>Div</small>${formatDivisionRecord_(team)}</span>` : ""}
        <span class="standing-stat"><small>PF</small>${formatPoints_(team.pointsFor)}</span>
      </div>
    </div>
  `;
}

// The green live dot now lives up by the global "Updated ..." timestamp
// (home-utility-row), not inside the Scoreboard card itself - this just
// shows/hides it based on whether the week being viewed is the live one.
function setScoreboardWeekStatus_(week) {
  const dot = document.getElementById("heroLiveDot");
  if (dot) dot.classList.toggle("hidden", week !== state.liveWeek);
}

// A game is still "projected" (hasn't kicked off / no real stats in yet)
// when ESPN's actual totals are both still 0 - the moment either side gets
// a real point, it flips to live on its own. This is per-game, not
// per-week, so Thursday night can go live while Sunday's games still show
// projected, no clock/timezone logic needed anywhere.
function isGameProjected_(game) {
  return Number(game.awayScore || 0) === 0 && Number(game.homeScore || 0) === 0;
}

// Builds the single consolidated header label - title text now carries
// both the live/projected state AND the week number, since the separate
// status chip is gone (whole header is one clickable week-picker target
// now). "Live" only ever shows on the actual current week; a past week
// you're browsing just reads "Scoreboard - Week N", no Live/Projected
// prefix, since those only mean something for the week in progress.
function scoreboardHeaderLabel_(week, allProjected) {
  if (allProjected) return `Projected — Week ${week}`;
  if (week === state.liveWeek) return `Live Scoreboard — Week ${week}`;
  return `Scoreboard — Week ${week}`;
}

function renderEspnScoreboard(games, week) {
  const card = document.getElementById("scoreboardCard");
  const body = document.getElementById("scoreboardBody");
  const titleEl = document.getElementById("scoreboardCardTitle");
  if (!body) return;

  if (!games.length) {
    hidePlayoffViews_();
    setScoreboardWeekStatus_(week);
    if (titleEl) titleEl.textContent = scoreboardHeaderLabel_(week, false);
    if (card) card.classList.remove("scoreboard-card-projected");
    body.innerHTML = `
      <p class="big-placeholder">No Week ${week} scoreboard yet.</p>
      <p class="muted">ESPN is connected. Matchups will fill once the schedule has games.</p>
    `;
    return;
  }

  setScoreboardWeekStatus_(week);

  // Card title/tint only switch to "Projected" when NOTHING in the week
  // has kicked off yet. The instant one game goes live, the card is a mix
  // of real/projected rows, so both revert to normal - the per-row tint
  // still tells you which individual games are which.
  const allProjected = games.every(isGameProjected_);
  if (isPlayoffWeek_(games)) {
    renderPlayoffScoreboard_(games, week, allProjected);
    return;
  }
  hidePlayoffViews_();
  if (titleEl) titleEl.textContent = scoreboardHeaderLabel_(week, allProjected);
  if (card) card.classList.toggle("scoreboard-card-projected", allProjected);

  body.innerHTML = `
    <div class="scoreboard-list">
      ${games.map(renderScoreboardGame).join("")}
    </div>
  `;
}

// ===== PLAYOFFS (v1.6.32) =====
// During playoff weeks the scoreboard card swaps to a bracket view and a
// separate Toilet Bowl card shows the consolation ladder (seeds below the
// playoff line). ESPN sends playoffTierType = "NONE" on every game for this
// league (confirmed live), so games are sorted here instead, from ESPN's
// playoff seeds (ESPN.gs v1.6.9.25) and each round's results: round 1 is
// every seed inside playoffTeamCount, later rounds are the previous round's
// winners + byes. A bye comes from ESPN as a game with one empty side.
// Without seeds (old ESPN.gs) nothing is tagged and the normal scoreboard
// renders exactly as before.
const PLAYOFF_TIER_WINNERS = "WINNERS_BRACKET";
const PLAYOFF_TIER_LOSERS = "LOSERS_CONSOLATION_LADDER";

function isPlayoffWeek_(games) {
  return games.some((game) => game.playoffTierType === PLAYOFF_TIER_WINNERS);
}

function isPlayoffWeekNumber_(week) {
  const regular = Number(state.regularSeasonWeeks) || 0;
  return Boolean(regular && Number(state.playoffTeamCount) && week > regular);
}

// Past playoff weeks are final, so they're cached for the session.
async function getPlayoffWeekGames_(week) {
  state.playoffWeekCache = state.playoffWeekCache || {};
  if (state.playoffWeekCache[week]) return state.playoffWeekCache[week];
  const res = await api("espnScoreboard", { week });
  const games = (res.scoreboard || []).filter((g) => Number(g.matchupPeriodId) === week);
  if (week < state.liveWeek) state.playoffWeekCache[week] = games;
  return games;
}

async function tagPlayoffGames_(week, games) {
  try {
    const regular = Number(state.regularSeasonWeeks);
    const byWeek = {};
    for (let w = regular + 1; w < week; w++) byWeek[w] = await getPlayoffWeekGames_(w);
    byWeek[week] = games;
    return classifyPlayoffWeeks_(byWeek)[week] || games;
  } catch (err) {
    return games;
  }
}

// Walks the playoff weeks in order and returns copies of each week's games
// tagged with playoffTierType + isBye.
function classifyPlayoffWeeks_(byWeek) {
  const teamCount = Number(state.playoffTeamCount) || 0;
  const weeks = Object.keys(byWeek).map(Number).sort((x, y) => x - y);
  const out = {};
  let alive = null;
  const hasTeam = (g, side) => g[`${side}TeamId`] != null && g[`${side}TeamId`] !== "";
  weeks.forEach((w) => {
    const games = byWeek[w] || [];
    if (!alive) {
      alive = new Set();
      games.forEach((g) => ["away", "home"].forEach((side) => {
        const seed = Number(g[`${side}Seed`]);
        if (hasTeam(g, side) && seed && seed <= teamCount) alive.add(String(g[`${side}TeamId`]));
      }));
    }
    const nextAlive = new Set();
    out[w] = games.map((g) => {
      const tagged = { ...g, isBye: false };
      const aIn = hasTeam(g, "away") && alive.has(String(g.awayTeamId));
      const hIn = hasTeam(g, "home") && alive.has(String(g.homeTeamId));
      if ((aIn && !hasTeam(g, "home")) || (hIn && !hasTeam(g, "away"))) {
        tagged.playoffTierType = PLAYOFF_TIER_WINNERS;
        tagged.isBye = true;
        nextAlive.add(String(aIn ? g.awayTeamId : g.homeTeamId));
      } else if (aIn && hIn) {
        tagged.playoffTierType = PLAYOFF_TIER_WINNERS;
        if (g.winner === "AWAY") nextAlive.add(String(g.awayTeamId));
        if (g.winner === "HOME") nextAlive.add(String(g.homeTeamId));
      } else if (Number(g.awaySeed) > teamCount && Number(g.homeSeed) > teamCount) {
        tagged.playoffTierType = PLAYOFF_TIER_LOSERS;
      } else if (tagged.playoffTierType === PLAYOFF_TIER_WINNERS || tagged.playoffTierType === PLAYOFF_TIER_LOSERS) {
        tagged.playoffTierType = "NONE";
      }
      return tagged;
    });
    alive = nextAlive;
  });
  return out;
}

function byeTeam_(game) {
  const side = game.awayTeamId != null && game.awayTeamId !== "" ? "away" : "home";
  return { teamId: game[`${side}TeamId`], teamName: game[`${side}TeamName`] || "", playoffSeed: Number(game[`${side}Seed`]) || 0 };
}

// Round 1 = first week after the regular season. Total rounds come from
// ESPN's playoffTeamCount (6 teams -> 3 rounds, 4 -> 2, 8 -> 3).
function playoffRoundInfo_(week) {
  const regular = Number(state.regularSeasonWeeks) || 0;
  const teamCount = Number(state.playoffTeamCount) || 0;
  const round = regular ? week - regular : 0;
  const totalRounds = teamCount > 1 ? Math.ceil(Math.log2(teamCount)) : 0;
  let name = "Playoffs";
  if (round > 0 && totalRounds) {
    const fromEnd = totalRounds - round;
    if (fromEnd <= 0) name = "Championship";
    else if (fromEnd === 1) name = "Semifinals";
    else if (fromEnd === 2) name = "Quarterfinals";
    else name = `Playoffs Round ${round}`;
  }
  return { round, totalRounds, name, isFinal: totalRounds > 0 && round >= totalRounds };
}

function playoffRoundName_(week) {
  return playoffRoundInfo_(week).name;
}

function gameSideValue_(game, side) {
  const projected = isGameProjected_(game);
  return Number((projected ? game[`${side}Projected`] : game[`${side}Score`]) || 0);
}

function renderPlayoffTeamRow_(game, side, leading) {
  const id = game[`${side}TeamId`];
  const name = game[`${side}TeamName`] || "TBD";
  const seed = game[`${side}Seed`];
  const projected = isGameProjected_(game);
  const score = projected ? game[`${side}Projected`] : game[`${side}Score`];
  const proj = game[`${side}Projected`];
  return `
    <div class="po-team${leading ? " up" : ""}">
      <span class="seed">${seed ? escapeHtml(String(seed)) : "–"}</span>
      <span class="po-name"><b class="team-name-clickable" data-team-id="${escapeHtml(String(id || ""))}" data-team-name="${escapeHtml(name)}" role="button" tabindex="0">${escapeHtml(name)}</b></span>
      <span class="po-score"><b>${formatScore_(score)}</b>${!projected && proj != null ? `<small>Proj ${formatScore_(proj)}</small>` : projected ? "<small>Projected</small>" : ""}</span>
    </div>`;
}

function renderPlayoffGame_(game, nextLabel) {
  const away = gameSideValue_(game, "away");
  const home = gameSideValue_(game, "home");
  const awayProj = Number(game.awayProjected || 0);
  const homeProj = Number(game.homeProjected || 0);
  const share = awayProj + homeProj > 0 ? Math.round((awayProj / (awayProj + homeProj)) * 100) : 50;
  return `
    <div class="po-game">
      ${renderPlayoffTeamRow_(game, "away", away > home)}
      ${renderPlayoffTeamRow_(game, "home", home > away)}
      <div class="po-bar" aria-hidden="true"><span style="width:${share}%"></span><span style="width:${100 - share}%"></span></div>
      ${nextLabel ? `<div class="po-next">${nextLabel}</div>` : ""}
    </div>`;
}

function renderPlayoffScoreboard_(games, week, allProjected) {
  const card = document.getElementById("scoreboardCard");
  const body = document.getElementById("scoreboardBody");
  const titleEl = document.getElementById("scoreboardCardTitle");
  const info = playoffRoundInfo_(week);

  if (card) {
    card.classList.remove("scoreboard-card-projected");
    card.classList.add("playoff-card");
  }
  if (titleEl) titleEl.textContent = `${info.name} — Week ${week}`;

  const winners = games.filter((g) => g.playoffTierType === PLAYOFF_TIER_WINNERS && !g.isBye);
  const byes = games.filter((g) => g.playoffTierType === PLAYOFF_TIER_WINNERS && g.isBye).map(byeTeam_);
  const losers = games.filter((g) => g.playoffTierType === PLAYOFF_TIER_LOSERS);
  const others = games.filter((g) => g.playoffTierType !== PLAYOFF_TIER_WINNERS && g.playoffTierType !== PLAYOFF_TIER_LOSERS);

  // "Winner faces..." - with exactly two games feeding the final, each
  // winner's next opponent is the other game's winner. Otherwise just name
  // the next round; ESPN doesn't publish future pairings ahead of time.
  const nextRoundName = info.isFinal ? "" : playoffRoundName_(week + 1);
  // Round 1 with byes (ESPN's standard bracket): the top bye seed plays
  // the winner of the game holding the lowest top seed, e.g. 6 teams:
  // #1 gets the 4/5 winner, #2 gets the 3/6 winner.
  const byeFor = new Map();
  if (byes.length && byes.length === winners.length) {
    const topSeed = (g) => Math.min(Number(g.awaySeed) || 99, Number(g.homeSeed) || 99);
    const sortedGames = winners.slice().sort((x, y) => topSeed(y) - topSeed(x));
    const sortedByes = byes.slice().sort((x, y) => x.playoffSeed - y.playoffSeed);
    sortedGames.forEach((g, idx) => byeFor.set(g, sortedByes[idx]));
  }
  const nextLabel = (game, i) => {
    const bye = byeFor.get(game);
    if (bye) return `Winner faces <strong>#${escapeHtml(String(bye.playoffSeed))} ${escapeHtml(bye.teamName || "")}</strong> · Week ${week + 1}`;
    if (info.isFinal) return "Winner takes the ship 🏆";
    if (winners.length === 2 && nextRoundName === "Championship") {
      const other = winners[1 - i];
      return `Winner faces <strong>${escapeHtml(other.awayTeamName || "TBD")} / ${escapeHtml(other.homeTeamName || "TBD")}</strong> for the ship`;
    }
    return nextRoundName ? `Winner → <strong>${escapeHtml(nextRoundName)} · Week ${week + 1}</strong>` : "";
  };

  const isLive = week === state.liveWeek && !allProjected;
  const pill = allProjected
    ? `<span class="status-chip">Projected</span>`
    : isLive ? `<span class="live-pill"><i></i>Live</span>` : `<span class="status-chip neutral">Final</span>`;

  body.innerHTML = `
    <div class="po-sub">${pill}</div>
    <div class="po-games">${winners.map((g, i) => renderPlayoffGame_(g, nextLabel(g, i))).join("")}</div>
    ${byes.length ? `<div class="po-bye">Bye: ${byes.map((t) => `<b>#${escapeHtml(String(t.playoffSeed))} ${escapeHtml(t.teamName || "")}</b>`).join(", ")}</div>` : ""}
    ${others.length ? `<p class="po-other-label">Other games</p><div class="scoreboard-list">${others.map(renderScoreboardGame).join("")}</div>` : ""}
    <button type="button" class="po-toggle" id="bracketToggleBtn" aria-expanded="false">View full bracket ›</button>
    <div class="bracket hidden" id="bracketGrid"></div>
  `;

  renderToiletBowl_(losers, week);

  // The 25s auto-refresh rebuilds this card; keep the bracket open if it was.
  if (state.bracketOpen) {
    const btn = document.getElementById("bracketToggleBtn");
    if (btn) toggleFullBracket_(btn);
  }
}

function hidePlayoffViews_() {
  document.getElementById("scoreboardCard")?.classList.remove("playoff-card");
  document.getElementById("toiletBowlCard")?.classList.add("hidden");
}

function renderToiletBowl_(games, week) {
  const card = document.getElementById("toiletBowlCard");
  const list = document.getElementById("toiletBowlList");
  const sub = document.getElementById("toiletBowlSub");
  if (!card || !list) return;
  if (!games.length) {
    card.classList.add("hidden");
    return;
  }
  card.classList.remove("hidden");
  if (sub) sub.textContent = `Week ${week} · Losers keep losing`;
  list.innerHTML = games.map((game) => `
    <div class="tb-row">
      <span class="team-name-clickable" data-team-id="${escapeHtml(String(game.awayTeamId || ""))}" data-team-name="${escapeHtml(game.awayTeamName || "TBD")}" role="button" tabindex="0">${escapeHtml(game.awayTeamName || "TBD")}</span>
      <strong>${formatScore_(gameSideValue_(game, "away"))}</strong>
      <small>vs</small>
      <span class="team-name-clickable" data-team-id="${escapeHtml(String(game.homeTeamId || ""))}" data-team-name="${escapeHtml(game.homeTeamName || "TBD")}" role="button" tabindex="0">${escapeHtml(game.homeTeamName || "TBD")}</span>
      <strong>${formatScore_(gameSideValue_(game, "home"))}</strong>
    </div>`).join("");
}

// Full bracket: loads every playoff week's scoreboard on first open (one
// call per round, only when someone taps the button).
async function toggleFullBracket_(btn) {
  const grid = document.getElementById("bracketGrid");
  if (!grid) return;
  const opening = grid.classList.contains("hidden");
  grid.classList.toggle("hidden", !opening);
  btn.setAttribute("aria-expanded", String(opening));
  btn.textContent = opening ? "Hide full bracket ‹" : "View full bracket ›";
  state.bracketOpen = opening;
  if (!opening || grid.dataset.loaded === "1") return;

  grid.innerHTML = `<p class="muted">Loading bracket...</p>`;
  const regular = Number(state.regularSeasonWeeks) || 0;
  const total = Number(state.totalWeeks) || 0;
  if (!regular || !total || total <= regular || !Number(state.playoffTeamCount)) {
    grid.innerHTML = `<p class="muted">Bracket unavailable - ESPN schedule settings missing.</p>`;
    return;
  }
  const weeks = [];
  for (let w = regular + 1; w <= total; w++) weeks.push(w);

  const results = await Promise.allSettled(weeks.map((w) => getPlayoffWeekGames_(w)));
  const byWeek = {};
  weeks.forEach((w, idx) => { byWeek[w] = results[idx].status === "fulfilled" ? results[idx].value : []; });
  const tagged = classifyPlayoffWeeks_(byWeek);
  let prevCount = 0;
  const columns = weeks.map((w, idx) => {
    const games = (tagged[w] || []).filter((g) => g.playoffTierType === PLAYOFF_TIER_WINNERS && !g.isBye);
    const byeGames = (tagged[w] || []).filter((g) => g.playoffTierType === PLAYOFF_TIER_WINNERS && g.isBye);
    const status = w < state.liveWeek ? "Final" : w === state.liveWeek ? "This week" : "Upcoming";
    let html;
    if (games.length) {
      html = games.map((g) => renderBracketMatch_(g, w)).join("");
      prevCount = games.length;
      // Byes get their own box so the next round's TBD slots add up.
      html = byeGames.map((g) => {
        const t = byeTeam_(g);
        return `<div class="br-m"><div class="w"><em>${t.playoffSeed ? escapeHtml(String(t.playoffSeed)) : ""}</em><span>${escapeHtml(t.teamName)}</span><b>BYE</b></div></div>`;
      }).join("") + html;
      prevCount += byeGames.length;
    } else {
      const slots = Math.max(1, Math.floor(prevCount / 2));
      html = Array.from({ length: slots }, () => `<div class="br-m tbd"><div><em></em><span>TBD</span><b>–</b></div><div><em></em><span>TBD</span><b>–</b></div></div>`).join("");
      prevCount = slots;
    }
    return `<div class="br-col"><h4>${escapeHtml(playoffRoundName_(w))}<small>Week ${w} · ${status}</small></h4>${html}</div>`;
  });
  grid.innerHTML = columns.join("");
  grid.dataset.loaded = "1";
}

function renderBracketMatch_(game, week) {
  const decided = game.winner === "HOME" || game.winner === "AWAY";
  const live = week === state.liveWeek && !decided;
  const row = (side) => {
    const name = game[`${side}TeamName`] || "TBD";
    const seed = game[`${side}Seed`];
    const won = decided && game.winner === side.toUpperCase();
    const lost = decided && !won;
    return `<div class="${won ? "w" : lost ? "l" : ""}"><em>${seed ? escapeHtml(String(seed)) : ""}</em><span>${escapeHtml(name)}</span><b>${formatScore_(gameSideValue_(game, side))}</b></div>`;
  };
  return `<div class="br-m${live ? " live" : ""}">${row("away")}${row("home")}</div>`;
}

function renderScoreboardGame(game) {
  const projected = isGameProjected_(game);
  const awayValue = projected ? game.awayProjected : game.awayScore;
  const homeValue = projected ? game.homeProjected : game.homeScore;

  return `
    <div class="score-row${projected ? " score-row-projected" : ""}">
      <span class="team-name-clickable" data-team-id="${escapeHtml(String(game.awayTeamId || ""))}" data-team-name="${escapeHtml(game.awayTeamName || "Away")}" role="button" tabindex="0">${escapeHtml(game.awayTeamName || "Away")}</span>
      <strong>${formatScore_(awayValue)}</strong>
      <small>at</small>
      <span class="team-name-clickable" data-team-id="${escapeHtml(String(game.homeTeamId || ""))}" data-team-name="${escapeHtml(game.homeTeamName || "Home")}" role="button" tabindex="0">${escapeHtml(game.homeTeamName || "Home")}</span>
      <strong>${formatScore_(homeValue)}</strong>
    </div>
  `;
}

function renderEspnDraftSettingsError() {
  const note = document.getElementById("draftSettingsNote");
  if (note) {
    note.textContent = "Draft settings unavailable - try Refresh data.";
  }
}

function renderEspnStandingsError() {
  setStandingsStatus("Standings error", false);

  const rows = document.getElementById("standingsRows");
  if (rows) {
    rows.innerHTML = `<div><b>?</b><span>Standings did not load</span><small>Tap Retry above.</small></div>`;
  }
}

function renderEspnScoreboardError(error) {
  setScoreboardStatus("Scoreboard error", false);

  const body = document.getElementById("scoreboardBody");
  if (body) {
    body.innerHTML = `
      <p class="big-placeholder">Scoreboard did not load.</p>
      <p class="muted">ESPN didn't respond - tap Retry above.</p>
    `;
  }
}

function computeWeeklyHighlights_(games) {
  if (!Array.isArray(games) || !games.length) return null;

  const teamScores = [];
  games.forEach((game) => {
    teamScores.push({ teamName: game.awayTeamName || "Away", score: Number(game.awayScore || 0) });
    teamScores.push({ teamName: game.homeTeamName || "Home", score: Number(game.homeScore || 0) });
  });

  if (!teamScores.length) return null;

  // Nothing has actually scored yet (current week before kickoff, or a
  // future week) - don't crown a "leader" out of a bunch of 0.0s.
  const anyScoring = teamScores.some((t) => t.score > 0);
  if (!anyScoring) return null;

  const top = teamScores.reduce((best, t) => (t.score > best.score ? t : best), teamScores[0]);
  const bottom = teamScores.reduce((worst, t) => (t.score < worst.score ? t : worst), teamScores[0]);

  let blowout = null;

  games.forEach((game) => {
    const away = Number(game.awayScore || 0);
    const home = Number(game.homeScore || 0);
    const margin = Math.abs(away - home);
    const entry = {
      margin,
      winner: away > home ? (game.awayTeamName || "Away") : (game.homeTeamName || "Home"),
      loser: away > home ? (game.homeTeamName || "Home") : (game.awayTeamName || "Away")
    };
    if (!blowout || margin > blowout.margin) blowout = entry;
  });

  // Mercy Killing only fires above a real blowout threshold - a 10-point
  // win isn't a mercy killing, it's just a normal week.
  if (blowout && blowout.margin <= HOT_SHEET_BLOWOUT_MARGIN) blowout = null;

  return { top, bottom, blowout };
}

function computeClosestGame_(games) {
  if (!Array.isArray(games) || !games.length) return null;

  let closest = null;
  games.forEach((game) => {
    const away = Number(game.awayScore || 0);
    const home = Number(game.homeScore || 0);
    if (!away && !home) return; // game hasn't started/scored yet

    const margin = Math.abs(away - home);
    const entry = {
      margin,
      winner: away > home ? (game.awayTeamName || "Away") : (game.homeTeamName || "Home"),
      loser: away > home ? (game.homeTeamName || "Home") : (game.awayTeamName || "Away")
    };
    if (!closest || margin < closest.margin) closest = entry;
  });

  // Nail-Biter only fires when the closest game is actually close - above
  // this margin it's just a normal win, not a nail-biter.
  if (closest && closest.margin > HOT_SHEET_NAIL_BITER_MARGIN) return null;

  return closest;
}

// Hot Sheet thresholds - categories below these don't fire that week, same
// as the existing "no data" rows: they just drop out of the list rather
// than forcing a weak/meaningless callout every single week.
const HOT_SHEET_BLOWOUT_MARGIN = 20; // Mercy Killing: margin must exceed this
const HOT_SHEET_NAIL_BITER_MARGIN = 9; // Nail-Biter: margin must be at or under this
const HOT_SHEET_UPSET_GAP = 2; // Upset City: loser's win-record edge over winner must be at least this

// Rotating snarky one-liners per category - picked at render time so the
// card doesn't say the exact same thing every week for the same result type.
// Wraps a team name in a highlighter-style span. Every dynamic value in the
// templates below goes through this (for team names) or escapeHtml directly
// (for player names) - the assembled line is trusted HTML by construction,
// which is why hotSheetRow_ no longer re-escapes the whole string.
function hlTeam_(name) {
  return `<span class="hot-sheet-highlight">${escapeHtml(name || "")}</span>`;
}

// Category titles also rotate per week (deterministic, same mechanism as
// the body lines below, but seeded separately so title and body don't
// always land on the same index together). Each category's original name
// is kept at the back of its own pool.
const HOT_SHEET_TITLES = {
  highRoller: ["Big Dick Energy", "Huevos Grandes", "Flex City", "High Roller"],
  seriouslyWtf: ["🤮 Gag", "Dumpster Fire", "Shit the Bed", "Seriously? WTF."],
  mercyKilling: ["Curb Stomped", "Body Bag", "Call the Morgue", "Mercy Killing"],
  nailBiter: ["Sphincter Clencher", "Heart Attack Special", "By a Gnat's Ass", "Nail-Biter"],
  wastedTalent: ["Dead Weight", "Bench Warmer", "Criminal Waste", "Wasted Talent"],
  managerMalfunction: ["Brain Fart", "Dumbass Move", "Self-Inflicted", "Manager Malfunction"],
  waiverWin: ["Dumpster Dive", "Trash to Treasure", "Degenerate Gambler", "Waiver Win"],
  upsetOfWeek: ["Giant Killer", "Chaos Agent", "Bracket Buster", "Upset City"]
};

const HOT_SHEET_TEMPLATES = {
  highRoller: [
    (d) => `${hlTeam_(d.teamName)} dropped ${formatScore_(d.score)} and is strutting around like he's got a 9-inch cock.`,
    (d) => `${hlTeam_(d.teamName)} went for ${formatScore_(d.score)}. BJ worthy?`,
    (d) => `${formatScore_(d.score)} points from ${hlTeam_(d.teamName)}. Cocky little bastard earned it.`,
    (d) => `${hlTeam_(d.teamName)} put up ${formatScore_(d.score)} and is already talking shit in the group chat. Deserved.`,
    (d) => `${formatScore_(d.score)} points. ${hlTeam_(d.teamName)} is walking around the house naked right now, flexing in the mirror.`
  ],
  seriouslyWtf: [
    (d) => `${hlTeam_(d.teamName)} shit the actual bed for ${formatScore_(d.score)} points. Burn the jersey.`,
    (d) => `${formatScore_(d.score)} points. ${hlTeam_(d.teamName)} should lose custody of this team.`,
    (d) => `${hlTeam_(d.teamName)} laid a ${formatScore_(d.score)}-point turd. Did you even set a lineup?`,
    (d) => `${formatScore_(d.score)} points. ${hlTeam_(d.teamName)}, that's a fireable offense.`,
    (d) => `${hlTeam_(d.teamName)} scored ${formatScore_(d.score)}. Absolute clown show - sell the team and take up knitting.`
  ],
  mercyKilling: [
    (d) => `${hlTeam_(d.winner)} curb-stomped ${hlTeam_(d.loser)} by ${formatScore_(d.margin)}. Somebody call it, he's dead.`,
    (d) => `${hlTeam_(d.winner)} ran a train on ${hlTeam_(d.loser)} - ${formatScore_(d.margin)}-point gangbang, no consent needed.`,
    (d) => `${hlTeam_(d.winner)} beat ${hlTeam_(d.loser)}'s ass by ${formatScore_(d.margin)} and didn't pull out.`,
    (d) => `${hlTeam_(d.winner)} put ${hlTeam_(d.loser)} in a body bag, ${formatScore_(d.margin)}-point massacre.`,
    (d) => `${hlTeam_(d.winner)} humiliated ${hlTeam_(d.loser)} by ${formatScore_(d.margin)}. Somebody check on him, that was brutal.`
  ],
  nailBiter: [
    (d) => `${hlTeam_(d.winner)} barely choked out ${hlTeam_(d.loser)} by ${formatScore_(d.margin)}. Change your shorts, bro.`,
    (d) => `${hlTeam_(d.winner)} edged ${hlTeam_(d.loser)} by ${formatScore_(d.margin)}. Literally edged him.`,
    (d) => `${hlTeam_(d.winner)} squeaked past ${hlTeam_(d.loser)} by ${formatScore_(d.margin)} - somebody light a cigarette.`,
    (d) => `${hlTeam_(d.winner)} survived ${hlTeam_(d.loser)} by ${formatScore_(d.margin)}. That's a goddamn heart attack.`,
    (d) => `${hlTeam_(d.winner)} beat ${hlTeam_(d.loser)} by a gnat's ass, ${formatScore_(d.margin)} points. Nut-tighteningly close.`
  ],
  wastedTalent: [
    (d) => `${hlTeam_(d.teamName)} left ${escapeHtml(d.playerName)} (${formatScore_(d.points)}) glued to the bench. Dumbass move.`,
    (d) => `${escapeHtml(d.playerName)} dropped ${formatScore_(d.points)} points doing jack shit for ${hlTeam_(d.teamName)}. Pure waste.`,
    (d) => `${hlTeam_(d.teamName)} benched ${escapeHtml(d.playerName)} and still has the balls to talk shit. Pathetic.`,
    (d) => `${escapeHtml(d.playerName)} put up ${formatScore_(d.points)} riding pine for ${hlTeam_(d.teamName)}. All dressed up, no action - like your sex life.`,
    (d) => `${hlTeam_(d.teamName)} let ${escapeHtml(d.playerName)} rot on the bench for ${formatScore_(d.points)}. Incompetence at its finest.`
  ],
  managerMalfunction: [
    (d) => `${hlTeam_(d.teamName)} left a combined ${formatScore_(d.points)} points stranded on the bench. Brutal roster management.`,
    (d) => `${hlTeam_(d.teamName)}'s bench alone put up ${formatScore_(d.points)} points - more than some starting lineups. Get it together.`,
    (d) => `${formatScore_(d.points)} points wasted on ${hlTeam_(d.teamName)}'s bench this week. Somebody needs a new strategy, or a new brain.`,
    (d) => `${hlTeam_(d.teamName)} is sitting on ${formatScore_(d.points)} unused bench points. That's not a lineup, that's a hostage situation.`,
    (d) => `${hlTeam_(d.teamName)} left ${formatScore_(d.points)} points on the pine total. Absolute managerial malpractice.`
  ],
  waiverWin: [
    (d) => `${escapeHtml(d.playerName)} (${hlTeam_(d.teamName)}'s waiver pickup) dropped ${formatScore_(d.points)}. Free money, no reach-around required.`,
    (d) => `${hlTeam_(d.teamName)} dug ${escapeHtml(d.playerName)} out of the trash and got ${formatScore_(d.points)}. One man's garbage, another man's jackpot.`,
    (d) => `${hlTeam_(d.teamName)} found ${escapeHtml(d.playerName)} in the gutter and he balled out for ${formatScore_(d.points)}. Degenerate gambler energy, paid off big.`,
    (d) => `${hlTeam_(d.teamName)} grabbed ${escapeHtml(d.playerName)} off the scrap heap for ${formatScore_(d.points)}. Absolute daylight robbery.`,
    (d) => `${escapeHtml(d.playerName)} was rotting in the waiver bin - until ${hlTeam_(d.teamName)} cashed in for ${formatScore_(d.points)}. Dumb luck or genius, who cares.`
  ],
  upsetOfWeek: [
    (d) => `${hlTeam_(d.winner)} had no goddamn business beating ${hlTeam_(d.loser)}. Somebody's getting fired for this.`,
    (d) => `${hlTeam_(d.winner)} straight-up mugged ${hlTeam_(d.loser)} in broad daylight.`,
    (d) => `${hlTeam_(d.winner)} snuck up on ${hlTeam_(d.loser)} and stole his lunch money, his dignity, and his confidence.`,
    (d) => `${hlTeam_(d.winner)} had zero business winning that - didn't matter, he still did it.`,
    (d) => `${hlTeam_(d.winner)} robbed ${hlTeam_(d.loser)} blind. Check the standings, this can't be real.`
  ]
};

// Deterministic per-week pick instead of Math.random() - the same week's
// card must read identically on every reload/refresh (and once it's
// archived), not reshuffle its wording each time someone opens the app.
//
// v1.6.29 fix: the old version hashed "{week}-{key}" directly and took it
// mod count - a weak hash on short, sequential strings like "10-x"/"11-x"
// has bad avalanche, so it was landing on the SAME template several weeks
// running instead of rotating (confirmed live: mercyKilling repeated 4
// weeks straight, seriouslyWtf 3 weeks straight). Fixed by building a
// deterministic shuffled ORDER of all `count` templates per category (via
// a real integer mixer, not string hashing), then stepping through that
// order one slot per week. That guarantees every template in a category
// gets used once before any of them repeat - no more early/clustered
// repeats. It can't make a category with only 5 lines never repeat across
// an entire ~17-week season (5 lines firing every week WILL cycle back
// starting week 6) - that needs more templates written, a separate ask.
function hotSheetTemplateOrder_(key, count) {
  const seedStr = String(key);
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }

  // splitmix32-style mixer - good avalanche even on small sequential seeds,
  // which is exactly what the old per-week string hash lacked.
  const nextRand_ = () => {
    seed = (seed + 0x9e3779b9) >>> 0;
    let z = seed;
    z = Math.imul(z ^ (z >>> 16), 0x21f0aaad);
    z = Math.imul(z ^ (z >>> 15), 0x735a2d97);
    z = (z ^ (z >>> 15)) >>> 0;
    return z / 4294967296;
  };

  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand_() * (i + 1));
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  return order;
}

function hotSheetTemplateIndex_(week, key, count) {
  if (count <= 0) return 0;
  const order = hotSheetTemplateOrder_(key, count);
  const position = ((Number(week) || 1) - 1) % count;
  return order[position];
}

function pickHotSheetLine_(key, data, week) {
  const templates = HOT_SHEET_TEMPLATES[key] || [];
  if (!templates.length || !data) return "";
  const index = hotSheetTemplateIndex_(week, key, templates.length);
  return templates[index](data);
}

// Seeded separately from the body-line pick (different key suffix) so the
// title and the body don't always land on the same rotation together.
function pickHotSheetTitle_(key, week) {
  const titles = HOT_SHEET_TITLES[key] || [];
  if (!titles.length) return "";
  const index = hotSheetTemplateIndex_(week, `${key}-title`, titles.length);
  return titles[index];
}

// text is trusted HTML assembled by the HOT_SHEET_TEMPLATES functions above
// (every dynamic value already escaped at the point of interpolation) - do
// not re-escape it here, that would show literal <span> tags.
function hotSheetRow_(key, week, text) {
  if (!text) return "";
  const label = pickHotSheetTitle_(key, week);
  return `
    <p class="hot-sheet-row">
      <span class="hot-sheet-tag">${escapeHtml(label)}:</span> <span class="hot-sheet-text">${text}</span>
    </p>
  `;
}

// Highest single point total left sitting on any bench league-wide - separate
// from Benched. Regretted., which requires an actual worse-starter swap; this
// one just flags raw wasted production.
function computeHighestScoringBench_(rosterByTeamId) {
  let best = null;
  Object.values(rosterByTeamId || {}).forEach((team) => {
    const bench = (Array.isArray(team.roster) ? team.roster : []).filter((p) => p.lineupSlot === "Bench");
    bench.forEach((player) => {
      const points = Number(player.points || 0);
      if (!best || points > best.points) {
        best = { teamName: team.teamName, playerName: player.name || "Unknown", points };
      }
    });
  });
  return best && best.points > 0 ? best : null;
}

// Separate from Wasted Talent (single standout benched player) - this is
// the whole team's combined bench total, so it reads as "worst overall
// roster management" rather than "one guy you should've started."
function computeManagerMalfunction_(rosterByTeamId) {
  let worst = null;
  Object.values(rosterByTeamId || {}).forEach((team) => {
    const bench = (Array.isArray(team.roster) ? team.roster : []).filter((p) => p.lineupSlot === "Bench");
    const total = bench.reduce((sum, p) => sum + Number(p.points || 0), 0);
    if (total > 0 && (!worst || total > worst.points)) {
      worst = { teamName: team.teamName, points: total };
    }
  });
  return worst;
}
// (acquisitionType stays tagged this way for as long as they're rostered,
// so this reads as "your waiver-wire guy" more than "this week's pickup" -
// close enough for the callout, just don't read it as brand-new adds only).
function computeWaiverWin_(rosterByTeamId) {
  let best = null;
  Object.values(rosterByTeamId || {}).forEach((team) => {
    const starters = (Array.isArray(team.roster) ? team.roster : []).filter(
      (p) => p.lineupSlot !== "Bench" && p.lineupSlot !== "IR"
    );
    starters.forEach((player) => {
      const acquisition = String(player.acquisitionType || "").toUpperCase();
      if (acquisition !== "WAIVER" && acquisition !== "FREEAGENT") return;
      const points = Number(player.points || 0);
      if (!best || points > best.points) {
        best = { teamName: team.teamName, playerName: player.name || "Unknown", points };
      }
    });
  });
  return best && best.points > 0 ? best : null;
}

// Approximate upset check: compares each winner/loser's overall season
// record (as of right now, which already includes this result) rather than
// their record heading into the game - a true pre-game upset check would
// need week-by-week standings history we don't pull. Good enough for a
// roast, not a stat-of-record.
function computeUpsetOfWeek_(games, standings) {
  if (!Array.isArray(games) || !games.length || !Array.isArray(standings) || !standings.length) return null;

  const recordByTeamName = {};
  standings.forEach((team) => {
    recordByTeamName[team.teamName] = Number(team.wins || 0) - Number(team.losses || 0);
  });

  let upset = null;
  games.forEach((game) => {
    const away = Number(game.awayScore || 0);
    const home = Number(game.homeScore || 0);
    if (!away && !home) return;

    const winner = away > home ? game.awayTeamName : game.homeTeamName;
    const loser = away > home ? game.homeTeamName : game.awayTeamName;
    if (!(winner in recordByTeamName) || !(loser in recordByTeamName)) return;

    const gap = recordByTeamName[loser] - recordByTeamName[winner];
    if (gap > 0 && (!upset || gap > upset.gap)) {
      upset = { winner, loser, gap };
    }
  });

  // Upset City only fires when the win-record gap is real - a 1-win edge
  // isn't an upset in a 12-team league, just a normal result.
  if (upset && upset.gap < HOT_SHEET_UPSET_GAP) return null;

  return upset;
}

// Always looks at the most recently *completed* week (liveWeek - 1), not
// whatever week the Scoreboard picker happens to be viewing - that's what
// keeps this readable as "last week's recap" instead of resetting to blank
// the moment a new week's games kick off.
async function loadHotSheet_(targetWeekOverride) {
  const targetWeek = Number.isFinite(targetWeekOverride)
    ? targetWeekOverride
    : Math.max(1, Number(state.liveWeek || 1) - 1);
  const dateline = document.getElementById("hotSheetDateline");
  if (dateline) dateline.textContent = `Week ${targetWeek} Edition`;

  const body = document.getElementById("hotSheetBody");
  if (!body) return;

  // Same week already rendered recently - last week's results don't move,
  // so skip the re-download (was refetching on every 25s tick).
  const last = state.hotSheetLoaded;
  if (last && last.week === targetWeek && Date.now() - last.at < HOT_SHEET_REFRESH_MS) return;

  try {
    const haveStandings = Array.isArray(state.espnStandings) && state.espnStandings.length;
    const [scoreboardResponse, rosterMap, standingsResponse] = await Promise.all([
      api("espnScoreboard", { week: targetWeek }),
      ensureRosterData_(targetWeek),
      haveStandings ? Promise.resolve({ standings: state.espnStandings }) : api("espnStandings").catch(() => null)
    ]);

    const games = getVisibleScoreboardGames_(scoreboardResponse.scoreboard || [], targetWeek);
    const standings = standingsResponse ? standingsResponse.standings || [] : [];
    renderHotSheet_(targetWeek, games, rosterMap, standings);
    state.hotSheetLoaded = { week: targetWeek, at: Date.now() };
  } catch (err) {
    body.innerHTML = `<p class="muted">Couldn't load last week's Hot Sheet - tap Retry above.</p>`;
  }
}

function renderHotSheet_(week, games, rosterMap, standings) {
  const body = document.getElementById("hotSheetBody");
  if (!body) return;

  const highlights = computeWeeklyHighlights_(games);
  if (!highlights) {
    body.innerHTML = `<p class="muted">No Week ${week} results yet.</p>`;
    return;
  }

  const closest = computeClosestGame_(games);
  const wastedTalent = computeHighestScoringBench_(rosterMap);
  const managerMalfunction = computeManagerMalfunction_(rosterMap);
  const waiverWin = computeWaiverWin_(rosterMap);
  const upset = computeUpsetOfWeek_(games, standings);

  const rows = [
    hotSheetRow_("highRoller", week, pickHotSheetLine_("highRoller", { teamName: highlights.top.teamName, score: highlights.top.score }, week)),
    hotSheetRow_("seriouslyWtf", week, pickHotSheetLine_("seriouslyWtf", { teamName: highlights.bottom.teamName, score: highlights.bottom.score }, week)),
    highlights.blowout ? hotSheetRow_("mercyKilling", week, pickHotSheetLine_("mercyKilling", highlights.blowout, week)) : "",
    closest ? hotSheetRow_("nailBiter", week, pickHotSheetLine_("nailBiter", closest, week)) : "",
    wastedTalent ? hotSheetRow_("wastedTalent", week, pickHotSheetLine_("wastedTalent", wastedTalent, week)) : "",
    managerMalfunction ? hotSheetRow_("managerMalfunction", week, pickHotSheetLine_("managerMalfunction", managerMalfunction, week)) : "",
    waiverWin ? hotSheetRow_("waiverWin", week, pickHotSheetLine_("waiverWin", waiverWin, week)) : "",
    upset ? hotSheetRow_("upsetOfWeek", week, pickHotSheetLine_("upsetOfWeek", upset, week)) : ""
  ].filter(Boolean);

  body.innerHTML = rows.length ? rows.join("") : `<p class="muted">No callouts for Week ${week} yet.</p>`;

  // One-line teaser shown while the card is collapsed: the first callout.
  const teaser = document.getElementById("hotSheetTeaser");
  if (teaser) {
    const first = (body.firstElementChild?.textContent || "").replace(/\s+/g, " ").trim();
    teaser.textContent = first ? (first.length > 90 ? first.slice(0, 88).trim() + "…" : first) : "Tap to read last week's damage";
  }
}

function renderShitShowPreview_(posts) {
  const body = document.getElementById("shitShowPreviewBody");
  if (!body) return;

  const latest = getTrashPostsNewestFirst_(posts || [])[0];
  if (!latest) {
    body.innerHTML = `<p class="muted">No trash yet. Be the first to talk shit.</p>`;
    return;
  }

  body.innerHTML = `
    <p class="shitshow-preview-line"><b>${escapeHtml(displayPoster(latest))}:</b> ${escapeHtml(latest.message || "")}</p>
    <p class="muted compact-note">${escapeHtml(latest.timestamp || "")}</p>
  `;
}

function renderShitShowUnreadBanner_(posts) {
  const banner = document.getElementById("shitShowUnreadBanner");
  const text = document.getElementById("shitShowUnreadBannerText");
  if (!banner || !text) return;

  const ordered = getTrashPostsNewestFirst_(posts || []);
  const count = countUnreadTrashPosts_(ordered);

  if (!count) {
    banner.classList.add("hidden");
    return;
  }

  text.textContent = count === 1 ? "1 new post in Shit Show" : `${count} new posts in Shit Show`;
  banner.classList.remove("hidden");
}

// Transient states (Syncing / error) - the status chip this used to write
// into is gone, so this writes straight into the header title instead.
// isLive is unused now (was only ever the chip's styling toggle) but left
// in the signature so call sites don't need touching.
function setScoreboardStatus(text) {
  const titleEl = document.getElementById("scoreboardCardTitle");
  if (!titleEl) return;
  titleEl.textContent = text;
}

function setStandingsStatus(text, isLive) {
  const status = document.getElementById("standingsStatus");
  if (!status) return;
  status.textContent = text;
  status.classList.toggle("neutral", !isLive);
}

function setEspnSyncText(text) {
  const el = document.getElementById("espnSyncText");
  if (el) el.textContent = text;
}

function getVisibleScoreboardGames_(scoreboard, week) {
  const games = Array.isArray(scoreboard) ? scoreboard : [];
  const currentWeekGames = games.filter((game) => Number(game.matchupPeriodId) === week);
  // 12 teams = 6 games, but playoff weeks also carry bye "games" (7 in
  // round 1), so the cap has to allow more than 6.
  return (currentWeekGames.length ? currentWeekGames : games).slice(0, 12);
}

function formatRecord_(team) {
  return `${Number(team.wins || 0)}-${Number(team.losses || 0)}${Number(team.ties || 0) ? `-${Number(team.ties || 0)}` : ""}`;
}

function formatDivisionRecord_(team) {
  return `${Number(team.divisionWins || 0)}-${Number(team.divisionLosses || 0)}${Number(team.divisionTies || 0) ? `-${Number(team.divisionTies || 0)}` : ""}`;
}

function formatPoints_(points) {
  const value = Number(points || 0);
  return value.toLocaleString(undefined, { maximumFractionDigits: 1 });
}

function formatScore_(score) {
  const value = Number(score || 0);
  return value ? value.toFixed(1).replace(/\.0$/, "") : "0";
}

function capitalize_(value) {
  const text = String(value || "").trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

function syncLiveTeamNameFromAppData(data) {
  if (!state.manager || !Array.isArray(data?.managers)) return;

  const match = data.managers.find((m) =>
    String(m?.manager || "").trim() === String(state.manager || "").trim()
  );
  const liveTeamName = cleanTeamName(match);

  if (!liveTeamName || liveTeamName === state.teamName) return;

  state.teamName = liveTeamName;
  localStorage.setItem("teamName", state.teamName);
}

function updateLastUpdatedText() {
  const el = document.getElementById("lastUpdatedText");
  if (!el) return;

  if (!state.lastUpdatedAt) {
    el.textContent = state.appData ? "Cached data · syncing…" : "Syncing league data…";
    return;
  }

  const stamp = state.lastUpdatedAt instanceof Date
    ? state.lastUpdatedAt
    : new Date(state.lastUpdatedAt);

  if (Number.isNaN(stamp.getTime())) {
    el.textContent = "League data loaded";
    return;
  }

  el.textContent = `Updated ${stamp.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
}

function renderSpotlightControl_(value) {
  const select = document.getElementById("spotlightSelect");
  if (!select) return;
  select.value = value;
}

async function setSpotlightCard_(value) {
  const select = document.getElementById("spotlightSelect");
  const status = document.getElementById("spotlightStatus");
  if (select) select.disabled = true;
  if (status) status.textContent = "Saving...";

  try {
    await api("setSpotlightCard", { manager: state.manager, pin: state.pin, value });
    await refreshData(true);
    if (status) status.textContent = "Saved.";
  } catch (err) {
    if (status) status.textContent = "Could not save: " + (err.message || err);
  } finally {
    if (select) select.disabled = false;
  }
}

// Abrasive one-liner summaries for the "2026 Changes from 2025" card, keyed
// by the exact Setting string from the RuleSettings sheet. These are the fun
// version of the change - the actual rule text in each accordion row stays
// serious/unambiguous, per the "keep the Rules tab unambiguous" rule.
const RULE_CHANGE_ONE_LINERS = {
  "Time Per Pick": "Draft Timer: Bumped to 90 seconds because somebody couldn't pick a kicker in under a minute.",
  "Passing": "Passing Bonus: Only pays out at 400+ yards now. Stop settling for mediocre.",
  "Rushing": "Yardage Bonuses: Stack bonuses for 100+ and 200+ yard games. Go off or go home.",
  "Receiving": "Yardage Bonuses: Stack bonuses for 100+ and 200+ yard games. Go off or go home.",
  "Kicking": "Kicking: Missed kicks hurt more now. Draft a better kicker.",
  "D/ST Stat Scoring": "D/ST Scoring: Turnovers pay bigger. Draft a defense that actually hits people.",
  "Playoff Transactions": "Playoff Lockout: Eliminated? Your roster's frozen. No sneaky last-minute moves.",
  "Votes Required to Veto": "Trades: Normal clock runs unless both sides ask for a rush job. Clean trade, both parties asking? Commish fast-tracks it. Smells shady? Enjoy the group vote, snake.",
  "Other Settings": "Schedule: Hand-built for 2026, and no, home field doesn't matter. Stop asking.",
  "Playoff Teams": "Playoffs: Win your division or grind for a wild card. Either way, earn it.",
  "Round 1 Format": "Playoffs: Win your division or grind for a wild card. Either way, earn it.",
  "Current Layout": "Divisions: Finish last? Enjoy getting shuffled into a new division like the rest of the bottom-feeders.",
  "Use Keepers": "Keepers: Floating the idea for 2027. Vote now before we decide for you."
};

function ruleVoteKey_(setting) {
  return String(setting || "").trim();
}

async function loadMyRuleVotes_() {
  if (!state.manager || !state.pin) return;
  try {
    const response = await api("getMyRuleVotes", { manager: state.manager, pin: state.pin });
    state.myRuleVotes = response.data?.votes || {};
    state.myRuleVotesLoaded = true;
    if (state.currentTab === "rules" && state.appData) {
      renderRules(state.appData.rules || state.appData.ruleSettings || []);
    }
  } catch (err) {
    // Non-fatal - votes just won't show as locked until a retry/refresh.
  }
}

// Picking 👍/👎 doesn't submit right away - it just picks a side and reveals
// the comment box + a Submit button, so the box isn't sitting there empty on
// every flagged rule until someone actually wants to vote.
function selectRuleVotePending_(widget, vote) {
  if (!widget || (vote !== "up" && vote !== "down")) return;
  widget.dataset.pendingVote = vote;
  widget.querySelectorAll(".rule-vote-btn").forEach((btn) => {
    btn.classList.toggle("pending", btn.dataset.vote === vote);
  });
  const confirmWrap = widget.querySelector(".rule-vote-confirm");
  if (confirmWrap) confirmWrap.classList.remove("hidden");
}

async function castRuleVote_(widget) {
  const key = ruleVoteKey_(widget ? widget.dataset.setting : "");
  const vote = widget ? widget.dataset.pendingVote : "";
  if (!key || (vote !== "up" && vote !== "down")) return;
  if (state.myRuleVotes[key]) return; // already locked, no revote

  const commentInput = widget.querySelector(".rule-vote-comment");
  const comment = commentInput ? commentInput.value.trim() : "";
  const status = widget.querySelector(".rule-vote-status");
  const submitBtn = widget.querySelector(".rule-vote-submit-btn");

  if (submitBtn) submitBtn.disabled = true;
  if (status) status.textContent = "Submitting...";

  try {
    await api("submitRuleVote", { manager: state.manager, pin: state.pin, setting: key, vote, comment });
    state.myRuleVotes[key] = { vote, comment };
    await refreshData(true);
    refreshRuleChangesDrawerIfOpen_();
  } catch (err) {
    if (status) status.textContent = "Could not vote: " + (err.message || err);
    if (submitBtn) submitBtn.disabled = false;
  }
}

// Help desk is reached from Settings > "Suggest a change / Ask a question"
// now, not a floating overlay or a topbar icon. Two quick actions, both
// post through the same submitRuleSuggestion endpoint: ruleArea carries
// "Suggestion" or "Question" so Will can tell them apart, plus an email
// alert to the commish on every submission (Code.gs).
function openHelpDeskDrawer_() {
  const existing = document.getElementById("helpDeskDrawer");
  if (existing) existing.remove();

  const drawer = document.createElement("div");
  drawer.id = "helpDeskDrawer";
  drawer.className = "drawer-backdrop week-picker-backdrop";
  drawer.innerHTML = `
    <section class="week-picker-panel" role="dialog" aria-modal="true" aria-label="Suggest a change or ask a question">
      <div class="week-picker-head">
        <h4>Suggest a change / Ask a question</h4>
        <button class="ghost-btn week-picker-close" type="button" aria-label="Close">&times;</button>
      </div>
      <div class="help-desk-body">
        <div class="help-desk-kind-row">
          <button type="button" class="help-desk-kind-btn active" data-kind="Suggestion">💡 Suggest a change</button>
          <button type="button" class="help-desk-kind-btn" data-kind="Question">❓ Ask a question</button>
        </div>
        <textarea id="helpDeskTextInput" maxlength="1000" placeholder="What should we change?"></textarea>
        <button type="button" id="helpDeskSendBtn" class="primary-btn compact-btn">Send</button>
        <small id="helpDeskStatus" class="muted"></small>
      </div>
    </section>
  `;

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) drawer.remove();
  });
  document.body.appendChild(drawer);
  drawer.querySelector(".week-picker-close").addEventListener("click", () => drawer.remove());

  const textInput = drawer.querySelector("#helpDeskTextInput");
  drawer.querySelectorAll(".help-desk-kind-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      drawer.querySelectorAll(".help-desk-kind-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      textInput.placeholder = btn.dataset.kind === "Question" ? "What do you want to know?" : "What should we change?";
    });
  });

  drawer.querySelector("#helpDeskSendBtn").addEventListener("click", submitHelpDeskMessage_);
}

function closeHelpDeskDrawer_() {
  const drawer = document.getElementById("helpDeskDrawer");
  if (drawer) drawer.remove();
}

async function submitHelpDeskMessage_() {
  const drawer = document.getElementById("helpDeskDrawer");
  if (!drawer) return;

  const textInput = drawer.querySelector("#helpDeskTextInput");
  const status = drawer.querySelector("#helpDeskStatus");
  const btn = drawer.querySelector("#helpDeskSendBtn");
  const kind = drawer.querySelector(".help-desk-kind-btn.active")?.dataset.kind || "Suggestion";

  const comment = textInput.value.trim();
  if (!comment) {
    if (status) status.textContent = "Type something first.";
    return;
  }

  if (btn) btn.disabled = true;
  if (status) status.textContent = "Sending...";

  try {
    await api("submitRuleSuggestion", { manager: state.manager, pin: state.pin, ruleArea: kind, comment });
    if (status) status.textContent = "Got it - thanks.";
    setTimeout(() => closeHelpDeskDrawer_(), 900);
  } catch (err) {
    if (status) status.textContent = "Could not send: " + (err.message || err);
  } finally {
    if (btn) btn.disabled = false;
  }
}

function renderRuleVoteWidget_(setting, feedback, badge) {
  const key = ruleVoteKey_(setting);
  const tally = feedback || { up: 0, down: 0, comments: [] };
  const mine = state.myRuleVotes[key];
  const locked = Boolean(mine);

  const comments = (tally.comments || [])
    .filter((c) => c.comment)
    .slice(-5)
    .map((c) => `<p class="rule-vote-comment-line"><b>${escapeHtml(c.manager)}</b> ${c.vote === "up" ? "\uD83D\uDC4D" : "\uD83D\uDC4E"}: ${escapeHtml(c.comment)}</p>`)
    .join("");

  const badgeHtml = badge
    ? `<span class="rule-badge ${badge.indexOf("Considering") === 0 ? "rule-badge-considering" : ""}">${escapeHtml(badge)}</span>`
    : "";

  return `
    <div class="rule-vote-widget" data-setting="${escapeHtml(key)}">
      <div class="rule-vote-buttons">
        ${badgeHtml}
        <button type="button" class="rule-vote-btn ${mine?.vote === "up" ? "voted" : ""}" data-vote="up" ${locked ? "disabled" : ""}>👍 ${tally.up || 0}</button>
        <button type="button" class="rule-vote-btn ${mine?.vote === "down" ? "voted" : ""}" data-vote="down" ${locked ? "disabled" : ""}>👎 ${tally.down || 0}</button>
        ${locked ? `<small class="muted">You voted ${mine.vote === "up" ? "👍" : "👎"}${mine.comment ? ` - "${escapeHtml(mine.comment)}"` : ""}</small>` : ""}
      </div>
      ${!locked ? `
        <div class="rule-vote-confirm hidden">
          <input type="text" class="rule-vote-comment" placeholder="Explain why you're bitchin'" maxlength="500">
          <button type="button" class="rule-vote-submit-btn">Submit vote</button>
          <small class="rule-vote-status muted"></small>
        </div>
      ` : ""}
      ${comments ? `<div class="rule-vote-comments">${comments}</div>` : ""}
    </div>
  `;
}

function ruleChangesListHtml_() {
  const rules = state.appData?.rules || state.appData?.ruleSettings || [];
  const feedback = state.appData?.ruleFeedback || {};
  const changedRules = rules.filter((r) => r.badge);

  if (!changedRules.length) return `<p class="muted">Nothing flagged yet.</p>`;

  return changedRules.map((rule) => {
    const key = ruleVoteKey_(rule.setting);
    const oneLiner = RULE_CHANGE_ONE_LINERS[rule.setting] || rule.setting;
    return `
      <div class="rules-change-item">
        <p>${escapeHtml(oneLiner)}</p>
        ${renderRuleVoteWidget_(key, feedback[key], rule.badge)}
      </div>
    `;
  }).join("");
}

function openRuleChangesDrawer_() {
  const existing = document.getElementById("ruleChangesDrawer");
  if (existing) existing.remove();

  const drawer = document.createElement("div");
  drawer.id = "ruleChangesDrawer";
  drawer.className = "drawer-backdrop";
  drawer.innerHTML = `
    <section class="drawer-panel" role="dialog" aria-modal="true" aria-label="2026 Changes from 2025">
      <div class="drawer-head">
        <div class="drawer-head-top">
          <div class="drawer-head-title">
            <h3>📌 2026 Changes from 2025</h3>
          </div>
          <button class="ghost-btn drawer-close" type="button" aria-label="Close">&times;</button>
        </div>
      </div>
      <div class="drawer-body" id="ruleChangesDrawerBody">${ruleChangesListHtml_()}</div>
    </section>
  `;

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) closeRuleChangesDrawer_();
  });

  document.body.appendChild(drawer);
  drawer.querySelector(".drawer-close").addEventListener("click", closeRuleChangesDrawer_);
}

function closeRuleChangesDrawer_() {
  const drawer = document.getElementById("ruleChangesDrawer");
  if (drawer) drawer.remove();
}

// The Oracle (formerly "2B1C Bot") - AI trash-talk/Q&A panel. Calls
// askLeagueBot on the backend, which reasons over live ESPN standings,
// the asking manager's own roster, FantasyPros rankings/projections,
// league rules, and recent trash talk. Manager/PIN come from the
// existing logged-in session - same values already used for every other
// authenticated call.
function openBotDrawer_() {
  const existing = document.getElementById("botDrawer");
  if (existing) existing.remove();

  const drawer = document.createElement("div");
  drawer.id = "botDrawer";
  drawer.className = "drawer-backdrop";
  drawer.innerHTML = `
    <section class="drawer-panel bot-drawer-panel" role="dialog" aria-modal="true" aria-label="The Oracle">
      <div class="drawer-head">
        <div class="drawer-head-top">
          <div class="drawer-head-title">
            <span class="eyebrow">THE ORACLE</span>
            <h3>Ask The Oracle</h3>
          </div>
          <button class="ghost-btn drawer-close" type="button" aria-label="Close">&times;</button>
        </div>
      </div>
      <div class="drawer-body bot-drawer-body">
        <div id="botMessages" class="bot-messages" aria-live="polite">
          <div class="bot-msg bot"><p>I see your standings, your roster, and your sad excuse for a waiver strategy. Ask me about the league - records, rankings, your own guys, the rules, whatever. Just don't ask who to start, I'm an oracle, not your lineup coach.</p></div>
        </div>
      </div>
      <form id="botInputRow" class="bot-input-row">
        <input id="botQuestionInput" type="text" placeholder="Ask The Oracle..." autocomplete="off" maxlength="300">
        <button type="submit" class="primary-btn bot-send-btn" id="botSendBtn">Send</button>
      </form>
    </section>
  `;

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) closeBotDrawer_();
  });

  document.body.appendChild(drawer);
  drawer.querySelector(".drawer-close").addEventListener("click", closeBotDrawer_);
  document.getElementById("botInputRow").addEventListener("submit", (event) => {
    event.preventDefault();
    sendBotQuestion_();
  });

  document.getElementById("botQuestionInput")?.focus();
}

function closeBotDrawer_() {
  const drawer = document.getElementById("botDrawer");
  if (drawer) drawer.remove();
}

function appendBotMessage_(role, text) {
  const list = document.getElementById("botMessages");
  if (!list) return null;
  const row = document.createElement("div");
  row.className = "bot-msg " + role;
  const p = document.createElement("p");
  p.textContent = text;
  row.appendChild(p);
  list.appendChild(row);
  list.scrollTop = list.scrollHeight;
  return row;
}

async function sendBotQuestion_() {
  const input = document.getElementById("botQuestionInput");
  const sendBtn = document.getElementById("botSendBtn");
  if (!input || !sendBtn) return;

  const question = input.value.trim();
  if (!question) return;

  appendBotMessage_("user", question);
  input.value = "";
  input.disabled = true;
  sendBtn.disabled = true;

  const typingRow = appendBotMessage_("typing", "Thinking...");

  try {
    const res = await api("askLeagueBot", {
      manager: state.manager,
      pin: state.pin,
      question
    });
    typingRow?.remove();
    appendBotMessage_("bot", (res.data && res.data.answer) || "No answer came back. Try again.");
  } catch (err) {
    typingRow?.remove();
    appendBotMessage_("error", (err && err.message) || "The Oracle is unavailable right now.");
  } finally {
    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
  }
}

function refreshRuleChangesDrawerIfOpen_() {
  const body = document.getElementById("ruleChangesDrawerBody");
  if (body) body.innerHTML = ruleChangesListHtml_();
}

function renderRules(rules) {
  const section = document.getElementById("rules");
  const feedback = state.appData?.ruleFeedback || {};

  const changedCount = rules.filter((r) => r.badge).length;

  section.innerHTML = `
    <section class="card rules-intro-card">
      <h3>Rule Review</h3>
      <p class="muted">Current league rules for 2026. Rules tagged "Changed for '26" are new this season - vote and tell us what you think below.</p>
    </section>
    <section class="rule-search-card">
      <div class="rule-search-bar">
        <span class="rule-search-icon" aria-hidden="true">⌕</span>
        <input id="ruleSearchInput" type="text" placeholder="Search rules - kicker, waivers, playoffs, IR..." aria-label="Search rules">
        <button class="rule-search-clear-btn hidden" id="ruleSearchClearBtn" type="button" aria-label="Clear search">✕</button>
        ${changedCount ? `<button type="button" id="ruleChangesLinkBtn" class="rule-changes-link">Changes from last year</button>` : ""}
      </div>
      <p id="ruleSearchStatus" class="muted compact-note hidden"></p>
    </section>
  `;

  if (!rules.length) {
    section.innerHTML += `<section class="card"><p class="muted">No rule rows loaded yet.</p></section>`;
    return;
  }

  const grouped = rules.reduce((acc, rule) => {
    const area = rule.ruleArea || rule.title || "Rules";
    if (!acc[area]) acc[area] = [];
    acc[area].push(rule);
    return acc;
  }, {});

  Object.entries(grouped).forEach(([area, rows]) => {
    const isOpen = state.expandedRuleAreas.has(area);
    const card = document.createElement("section");
    card.className = "card rule-accordion" + (isOpen ? " open" : "");
    card.dataset.ruleArea = area;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "rule-accordion-head";
    btn.innerHTML = `
      <span>
        <b>${escapeHtml(area)}</b>
      </span>
    `;
    btn.addEventListener("click", () => toggleRuleArea(area));

    const body = document.createElement("div");
    body.className = "rule-accordion-body";

    rows.forEach((rule) => {
      const setting = rule.setting || "Setting";
      const baseline = rule.baselineValue || rule.baseline || "";
      const proposed = rule.proposedValue || rule.proposed || "";
      const finalValue = rule.finalValue || "";
      const notes = rule.notes || "";
      const badge = rule.badge || "";

      // Display value: Final Value once a rule is finalized, falling back to
      // Baseline Value while it's still pending review. Only one "current"
      // value line is shown - Proposed only shows separately while a rule
      // hasn't been finalized yet (matches the "not final until commissioner
      // review" framing above).
      const currentValue = finalValue || baseline;
      const key = ruleVoteKey_(setting);

      const row = document.createElement("div");
      row.className = "rule-row";
      row.dataset.search = buildSearchBlob_([area, setting, baseline, proposed, finalValue, notes, badge]);
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(setting)}</strong>
          ${currentValue ? `<span>${escapeHtml(currentValue)}</span>` : ""}
          ${(proposed && !finalValue) ? `<span><b>Proposed:</b> ${escapeHtml(proposed)}</span>` : ""}
          ${notes ? `<em>${escapeHtml(notes)}</em>` : ""}
          ${badge ? renderRuleVoteWidget_(key, feedback[key], badge) : ""}
        </div>
      `;
      body.appendChild(row);
    });

    card.appendChild(btn);
    card.appendChild(body);
    section.appendChild(card);
  });

  const searchInput = document.getElementById("ruleSearchInput");
  const clearBtn = document.getElementById("ruleSearchClearBtn");
  if (searchInput) {
    searchInput.value = state.ruleQuery;
    searchInput.addEventListener("input", () => {
      filterRules(searchInput.value);
      if (clearBtn) clearBtn.classList.toggle("hidden", !searchInput.value);
    });
  }
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", !state.ruleQuery);
    clearBtn.addEventListener("click", () => {
      state.ruleQuery = "";
      if (searchInput) searchInput.value = "";
      clearBtn.classList.add("hidden");
      filterRules("");
    });
  }
  filterRules(state.ruleQuery);
}

function stemWord_(word) {
  return word.replace(/(ing|ers|er|es|s)$/i, "");
}

function normalizeSearchToken_(word) {
  return word.replace(/['’]/g, "").replace(/[\/\-]/g, "");
}

const RULE_SEARCH_SYNONYMS = {
  rb: ["running", "back", "rush"],
  wr: ["receiver", "wide"],
  te: ["tight", "end"],
  qb: ["quarterback"],
  k: ["kick"],
  dst: ["defense", "special", "team"],
  ir: ["injured", "reserve"],
  faab: ["waiver", "budget"],
  fg: ["field", "goal"]
};

function blobHasWordStartingWith_(blob, term) {
  return Boolean(term) && blob.includes(` ${term}`);
}

function tokenMatches_(rowBlob, token) {
  if (blobHasWordStartingWith_(rowBlob, token)) return true;
  const alternates = RULE_SEARCH_SYNONYMS[token];
  return Boolean(alternates && alternates.some((alt) => blobHasWordStartingWith_(rowBlob, stemWord_(alt))));
}

function buildSearchBlob_(parts) {
  const words = parts
    .join(" ")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(normalizeSearchToken_)
    .map(stemWord_);
  return ` ${words.join(" ")} `;
}

function filterRules(query) {
  state.ruleQuery = query;
  const queryTokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(normalizeSearchToken_)
    .map(stemWord_);
  const q = queryTokens.join(" ");
  const section = document.getElementById("rules");
  const status = document.getElementById("ruleSearchStatus");
  if (!section) return;

  const cards = section.querySelectorAll(".rule-accordion");
  let visibleRuleCount = 0;
  let visibleAreaCount = 0;

  cards.forEach((card) => {
    const rows = card.querySelectorAll(".rule-row");
    let cardHasMatch = false;

    rows.forEach((row) => {
      const rowBlob = row.dataset.search || "";
      const matches = queryTokens.length === 0 || queryTokens.every((token) => tokenMatches_(rowBlob, token));
      row.classList.toggle("hidden", !matches);
      if (matches) {
        cardHasMatch = true;
        visibleRuleCount += 1;
      }
    });

    card.classList.toggle("hidden", !cardHasMatch);
    card.classList.toggle("search-open", Boolean(q) && cardHasMatch);
    if (cardHasMatch) visibleAreaCount += 1;
  });

  if (!status) return;

  if (!q) {
    status.classList.add("hidden");
    status.textContent = "";
  } else if (visibleRuleCount === 0) {
    status.classList.remove("hidden");
    status.textContent = `No rules match "${query.trim()}".`;
  } else {
    status.classList.remove("hidden");
    status.textContent = `${visibleRuleCount} rule${visibleRuleCount === 1 ? "" : "s"} in ${visibleAreaCount} area${visibleAreaCount === 1 ? "" : "s"} match "${query.trim()}".`;
  }
}

function toggleRuleArea(area) {
  if (state.expandedRuleAreas.has(area)) {
    state.expandedRuleAreas.delete(area);
  } else {
    state.expandedRuleAreas.add(area);
  }

  const card = document.querySelector(`.rule-accordion[data-rule-area="${cssEscape_(area)}"]`);
  if (card) {
    card.classList.toggle("open", state.expandedRuleAreas.has(area));
  }
}

function cssEscape_(value) {
  if (window.CSS && CSS.escape) return CSS.escape(value);
  return String(value).replace(/["\\]/g, "\\$&");
}


// v1.8.0 - Hall of Fame. The newest season with a champion is the hero
// banner (big gold throne); older seasons are banners with a huge outlined
// year. Runner-up (silver throne) and last place are one-liners. Seasons
// from AWARDS_START_SEASON on get a hanging purple participation ribbon
// that opens that year's award wall. If the live season isn't in the
// Champions sheet yet, its champion + runner-up come from the ESPN
// championship game (same bracket logic as Home); the Sheet stays the
// record for past years. Last place still comes only from LeagueHistory.
const AWARDS_START_SEASON = 2026;
const AWARDS_LIVE_SEASON = 2026; // the season ESPN.gs serves by default
const AWARD_DEFS = [
  { key: "bigBrain", name: "Big Brain Energy", icon: "big-brain-energy", desc: "Best lineup efficiency (most of your max possible points)" },
  { key: "blindfolded", name: "Blindfolded Lineup", icon: "blindfolded-lineup", desc: "Worst lineup efficiency (most points left on the bench)" },
  { key: "robbed", name: "Robbed", icon: "robbed", desc: "Highest score in a loss" },
  { key: "jvWins", name: "JV Wins", icon: "jv-wins", desc: "Lowest score that still won" },
  { key: "ceaseDesist", name: "Cease And Desist", icon: "cease-and-desist", desc: "Biggest blowout of the season" },
  { key: "foreskin", name: "By The Foreskin", icon: "by-the-foreskin", desc: "Narrowest win of the season" },
  { key: "espnRogue", name: "ESPN Rogue", icon: "espn-rogue", desc: "Beat ESPN's starter projection by the most" },
  { key: "autoPilot", name: "ESPN Auto-Pilot", icon: "espn-auto-pilot", desc: "Missed ESPN's starter projection by the most" }
];
const AWARD_KEYS_LIVE = new Set(["robbed", "jvWins", "ceaseDesist", "foreskin"]);
const awardsCache_ = {};

function lastPlaceForSeason_(history, season) {
  const rows = (history || []).filter((row) => String(row.season) === String(season) && Number(row.finalRank) > 0);
  if (!rows.length) return null;
  return rows.reduce((worst, row) => (Number(row.finalRank) > Number(worst.finalRank) ? row : worst));
}

function managerForTeam_(season, teamName) {
  const rows = state.appData?.teamsDivisions || [];
  const row = rows.find((r) => String(r.season) === String(season) && r.teamName === teamName)
    || rows.find((r) => r.teamName === teamName);
  if (!row) return "";
  return [row.manager, row.coManager].filter(Boolean).join(" / ");
}

// Hanging satin ribbon, like a classic purple participation ribbon.
function hangingRibbonHtml_(season) {
  return `
    <button type="button" class="hof-ribbon" data-season="${escapeHtml(season)}" aria-label="${escapeHtml(season)} participation trophies">
      <span class="hof-ribbon-sheen" aria-hidden="true"></span>
      <span class="hof-ribbon-yr">’${escapeHtml(String(season).slice(2))}</span>
      <img class="hof-ribbon-mini" src="assets/awards/participation-throne.svg" alt="" aria-hidden="true">
      <span class="hof-ribbon-txt">Participation<br>Trophies</span>
    </button>`;
}

function seasonBannerHtml_(champ, history, isHero) {
  const year = String(champ.year);
  const last = lastPlaceForSeason_(history, year);
  const hasAwards = Number(year) >= AWARDS_START_SEASON;
  const champTeam = champ.championTeam || champ.champion || "";
  const ruTeam = champ.runnerUpTeam || champ.runnerUp || "";
  const ribbon = hasAwards ? hangingRibbonHtml_(year) : "";
  const fromEspn = champ.fromEspn ? `<span class="hof-src">From ESPN</span>` : "";

  if (!champTeam) {
    return `
      <article class="hof-season hof-pending${hasAwards ? " has-ribbon" : ""}">
        ${ribbon}
        <div class="hof-top">
          <h3 class="hof-year" aria-label="${escapeHtml(year)} season">${escapeHtml(year)}</h3>
          <p class="hof-wait">Champion not crowned yet.<br><span>Fills in from ESPN once the final is decided.</span></p>
        </div>
      </article>`;
  }

  return `
    <article class="hof-season${isHero ? " hof-hero" : ""}${hasAwards ? " has-ribbon" : ""}">
      ${ribbon}
      <div class="hof-top">
        <h3 class="hof-year" aria-label="${escapeHtml(year)} season">${escapeHtml(year)}</h3>
        <div class="hof-champ">
          <img class="hof-cup" src="assets/awards/championship-trophy.svg" alt="Championship trophy">
          <div>
            ${isHero ? `<span class="hof-kicker">Reigning champion</span>` : ""}
            <strong>${escapeHtml(champTeam)}</strong>
            <small>${escapeHtml(champ.championManager || "")}</small>
            ${fromEspn}
          </div>
        </div>
      </div>
      <div class="hof-foot">
        <div class="hof-lines">
          ${ruTeam ? `<p class="hof-line hof-ru"><img src="assets/awards/runner-up-trophy.svg" alt=""><span><b>First loser:</b> ${escapeHtml(ruTeam)}${champ.runnerUpManager ? ` <i>· ${escapeHtml(champ.runnerUpManager)}</i>` : ""}</span></p>` : ""}
          ${last ? `<p class="hof-line hof-last"><span class="hof-last-tag">Last</span><span><b>${escapeHtml(last.teamName)}</b>${last.manager ? ` <i>· ${escapeHtml(last.manager)}</i>` : ""}${last.record ? ` <i>· ${escapeHtml(last.record)}</i>` : ""}</span></p>` : ""}
        </div>
        <button type="button" class="hof-standings" data-season="${escapeHtml(year)}">Standings ›</button>
      </div>
    </article>`;
}

function renderChampions(champions, history = []) {
  const section = document.getElementById("champs");
  const rows = (champions || []).map((c) => ({ ...c }));
  let live = rows.find((c) => String(c.year) === String(AWARDS_LIVE_SEASON));
  if (!live) {
    live = { year: String(AWARDS_LIVE_SEASON) };
    rows.push(live);
  }
  const liveResult = state.liveSeasonResult;
  if (!(live.championTeam || live.champion) && liveResult) {
    Object.assign(live, liveResult, { fromEspn: true });
  }

  rows.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
  const heroYear = (rows.find((c) => c.championTeam || c.champion) || {}).year;

  section.innerHTML = `
    <header class="hof-head"><h2>Hall of Fame</h2></header>
    <section class="hof-wall">
      ${rows.map((c) => seasonBannerHtml_(c, history, String(c.year) === String(heroYear))).join("")}
    </section>
  `;

  section.querySelectorAll(".hof-standings").forEach((btn) => btn.addEventListener("click", () => openSeasonStandings(btn.dataset.season)));
  section.querySelectorAll(".hof-ribbon").forEach((btn) => btn.addEventListener("click", () => openSeasonAwards_(btn.dataset.season)));

  if (!(live.championTeam || live.champion) && !state.liveSeasonResultTried) loadLiveSeasonResult_();
}

// Champion + runner-up of the live season from ESPN's championship game.
// Only fills in once that game has a winner; otherwise the season shows
// "Champion not crowned yet".
async function loadLiveSeasonResult_() {
  state.liveSeasonResultTried = true;
  try {
    if (!state.regularSeasonWeeks || !state.playoffTeamCount) {
      const settings = await api("espnSettings");
      const sched = settings.scheduleSettings || {};
      const total = Number(sched.matchupPeriodCount) || null;
      state.regularSeasonWeeks = state.regularSeasonWeeks || Number(sched.regularSeasonMatchupPeriodCount) || total;
      state.playoffTeamCount = state.playoffTeamCount || Number(sched.playoffTeamCount) || null;
    }
    const regular = Number(state.regularSeasonWeeks);
    const teamCount = Number(state.playoffTeamCount);
    if (!regular || !(teamCount > 1)) return;
    const rounds = Math.ceil(Math.log2(teamCount));
    const byWeek = {};
    for (let w = regular + 1; w <= regular + rounds; w++) byWeek[w] = await getPlayoffWeekGames_(w);
    const finalWeek = regular + rounds;
    const tagged = classifyPlayoffWeeks_(byWeek)[finalWeek] || [];
    const title = tagged.find((g) => g.playoffTierType === PLAYOFF_TIER_WINNERS && !g.isBye && (g.winner === "HOME" || g.winner === "AWAY"));
    if (!title) return;
    const homeWon = title.winner === "HOME";
    const championTeam = homeWon ? title.homeTeamName : title.awayTeamName;
    const runnerUpTeam = homeWon ? title.awayTeamName : title.homeTeamName;
    state.liveSeasonResult = {
      championTeam,
      championManager: managerForTeam_(AWARDS_LIVE_SEASON, championTeam),
      runnerUpTeam,
      runnerUpManager: managerForTeam_(AWARDS_LIVE_SEASON, runnerUpTeam)
    };
    if (state.appData) renderChampions(state.appData.champions || [], state.appData.leagueHistory || []);
  } catch (err) {
    // ESPN down: the live season keeps its "not crowned yet" banner.
  }
}

// Pure: takes scoreboard games (normalizeScoreboard_ shape) for the weeks
// that count, returns the four score-based awards.
function computeScoreAwards_(games) {
  let robbed = null, jvWins = null, ceaseDesist = null, foreskin = null;
  (games || []).forEach((g) => {
    if (g.homeTeamId == null || g.awayTeamId == null) return; // bye
    const home = Number(g.homeScore || 0), away = Number(g.awayScore || 0);
    if (!home && !away) return; // not played
    if (home === away) return; // tie
    const homeWon = home > away;
    const win = homeWon ? { team: g.homeTeamName, pts: home } : { team: g.awayTeamName, pts: away };
    const loss = homeWon ? { team: g.awayTeamName, pts: away } : { team: g.homeTeamName, pts: home };
    const margin = Math.round((win.pts - loss.pts) * 100) / 100;
    const base = { week: g.week, winTeam: win.team, winPts: win.pts, lossTeam: loss.team, lossPts: loss.pts, margin };
    if (!robbed || loss.pts > robbed.lossPts) robbed = base;
    if (!jvWins || win.pts < jvWins.winPts) jvWins = base;
    if (!ceaseDesist || margin > ceaseDesist.margin) ceaseDesist = base;
    if (!foreskin || margin < foreskin.margin) foreskin = base;
  });
  return { robbed, jvWins, ceaseDesist, foreskin };
}

function awardLine_(key, g) {
  if (!g) return { team: "", detail: "No games found" };
  const pts = (n) => Number(n).toFixed(2);
  const score = `Wk ${g.week} · ${pts(g.winPts)}-${pts(g.lossPts)}`;
  if (key === "robbed") return { team: g.lossTeam, detail: `${pts(g.lossPts)} pts and still lost to ${g.winTeam} · Wk ${g.week}` };
  if (key === "jvWins") return { team: g.winTeam, detail: `Won with ${pts(g.winPts)} pts over ${g.lossTeam} · Wk ${g.week}` };
  if (key === "ceaseDesist") return { team: g.winTeam, detail: `Beat ${g.lossTeam} by ${pts(g.margin)} · ${score}` };
  return { team: g.winTeam, detail: `Beat ${g.lossTeam} by ${pts(g.margin)} · ${score}` };
}

async function loadSeasonGames_(season) {
  if (awardsCache_[season]) return awardsCache_[season];
  const weeks = Number(state.regularSeasonWeeks) || 14;
  const list = Array.from({ length: weeks }, (_, i) => i + 1);
  const games = [];
  // 4 at a time so we don't fire 14 Apps Script calls at once.
  for (let i = 0; i < list.length; i += 4) {
    const batch = list.slice(i, i + 4);
    const results = await Promise.all(batch.map((week) => api("espnScoreboard", { week, season })));
    results.forEach((res, j) => (res.scoreboard || []).forEach((g) => games.push({ ...g, week: batch[j] })));
  }
  awardsCache_[season] = games;
  return games;
}

async function openSeasonAwards_(season) {
  closeSeasonStandings();
  const existing = document.getElementById("awardsModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "awardsModal";
  modal.className = "modal-backdrop";
  modal.innerHTML = `
    <section class="modal-card hof-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(season)} participation trophies">
      <div class="modal-head">
        <div>
          <span class="mini-label">’${escapeHtml(String(season).slice(2))} Participation Trophies</span>
          <h3>${escapeHtml(season)} awards</h3>
        </div>
        <button class="ghost-btn modal-close" type="button">Close</button>
      </div>
      <div class="modal-body">
        <p class="muted hof-sub">Regular season, weeks 1-${Number(state.regularSeasonWeeks) || 14}. A manager can win more than one.</p>
        <div class="hof-awards" id="awardsWall"><p class="muted">Counting the damage…</p></div>
      </div>
    </section>
  `;
  modal.addEventListener("click", (event) => { if (event.target === modal) modal.remove(); });
  document.body.appendChild(modal);
  modal.querySelector(".modal-close").addEventListener("click", () => modal.remove());

  const wall = modal.querySelector("#awardsWall");
  let computed = null;
  let failed = false;
  try {
    computed = computeScoreAwards_(await loadSeasonGames_(season));
  } catch (err) {
    failed = true;
  }
  if (!document.body.contains(modal)) return;

  const liveDefs = AWARD_DEFS.filter((d) => AWARD_KEYS_LIVE.has(d.key));
  const lockedDefs = AWARD_DEFS.filter((d) => !AWARD_KEYS_LIVE.has(d.key));
  const tiles = liveDefs.map((def) => {
    let winner = `<em class="hof-off">Couldn't reach ESPN - try again</em>`;
    if (!failed) {
      const line = awardLine_(def.key, computed[def.key]);
      winner = `<b class="hof-winner">${escapeHtml(line.team)}</b><em>${escapeHtml(line.detail)}</em>`;
    }
    return `<article class="hof-award"><img src="assets/awards/${def.icon}.svg" alt=""><strong>${escapeHtml(def.name)}</strong><small>${escapeHtml(def.desc)}</small>${winner}</article>`;
  }).join("");
  const locked = `
    <div class="hof-locked">
      <div class="hof-locked-icons">${lockedDefs.map((d) => `<img src="assets/awards/${d.icon}.svg" alt="">`).join("")}</div>
      <p><b>${lockedDefs.length} more unlock in ${Number(season) + 1}:</b> ${lockedDefs.map((d) => escapeHtml(d.name)).join(", ")}</p>
    </div>`;
  wall.innerHTML = `<div class="hof-award-grid">${tiles}</div>${locked}`;
}

function openSeasonStandings(season) {
  const history = state.appData?.leagueHistory || [];
  const rows = history
    .filter((row) => String(row.season) === String(season))
    .sort((a, b) => Number(a.finalRank || 999) - Number(b.finalRank || 999));

  const existing = document.getElementById("standingsModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "standingsModal";
  modal.className = "modal-backdrop";
  modal.innerHTML = `
    <section class="modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(season)} final standings">
      <div class="modal-head">
        <div>
          <span class="mini-label">Final standings</span>
          <h3 class="hof-year hof-modal-year">${escapeHtml(season)}</h3>
        </div>
        <button class="ghost-btn modal-close" type="button">Close</button>
      </div>
      <div class="modal-body">
        ${rows.length ? rows.map((row, i) => renderStandingRow(row, i === rows.length - 1)).join("") : `<p class="muted">No standings rows loaded for ${escapeHtml(season)}.</p>`}
      </div>
    </section>
  `;

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeSeasonStandings();
  });

  document.body.appendChild(modal);
  modal.querySelector(".modal-close").addEventListener("click", closeSeasonStandings);
}

function closeSeasonStandings() {
  const modal = document.getElementById("standingsModal");
  if (modal) modal.remove();
}

const NFL_TEAM_ABBREV = {
  0: "FA", 1: "ATL", 2: "BUF", 3: "CHI", 4: "CIN", 5: "CLE", 6: "DAL", 7: "DEN",
  8: "DET", 9: "GB", 10: "TEN", 11: "IND", 12: "KC", 13: "LV", 14: "LAR", 15: "MIA",
  16: "MIN", 17: "NE", 18: "NO", 19: "NYG", 20: "NYJ", 21: "PHI", 22: "ARI", 23: "PIT",
  24: "LAC", 25: "SF", 26: "SEA", 27: "TB", 28: "WSH", 29: "CAR", 30: "JAX", 33: "BAL", 34: "HOU"
};

const ROSTER_STARTER_SLOT_ORDER = ["QB", "RB", "WR", "TE", "FLEX", "D/ST", "K"];

function handleTeamRowClick_(event) {
  const el = event.target.closest("[data-team-id]");
  if (!el || !el.dataset.teamId) return;
  openRosterDrawer(el.dataset.teamId, el.dataset.teamName || "");
}

function handleTeamRowKeydown_(event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const el = event.target.closest("[data-team-id]");
  if (!el || !el.dataset.teamId) return;
  event.preventDefault();
  openRosterDrawer(el.dataset.teamId, el.dataset.teamName || "");
}

async function openRosterDrawer(teamId, teamName) {
  if (!state.loggedIn || !teamId) return;

  const existing = document.getElementById("rosterDrawer");
  if (existing) existing.remove();

  const drawer = document.createElement("div");
  drawer.id = "rosterDrawer";
  drawer.className = "drawer-backdrop";
  drawer.innerHTML = `
    <section class="drawer-panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(teamName)} roster">
      <div class="drawer-head">
        <div class="drawer-head-top">
          <div class="drawer-head-title">
            <h3>${escapeHtml(teamName || "Team")}</h3>
          </div>
          <button class="ghost-btn drawer-close" type="button" aria-label="Close">&times;</button>
        </div>
        <div class="drawer-head-contacts">${renderTeamContacts_(teamName)}</div>
      </div>
      <div class="drawer-body" id="rosterDrawerBody">
        <p class="muted">Loading roster...</p>
      </div>
    </section>
  `;

  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) closeRosterDrawer();
  });

  document.body.appendChild(drawer);
  drawer.querySelector(".drawer-close").addEventListener("click", closeRosterDrawer);

  try {
    const rosterMap = await ensureRosterData_(state.currentWeek || 1);
    const entry = rosterMap[String(teamId)];
    renderRosterDrawerBody_(entry, teamName);
  } catch (error) {
    const body = document.getElementById("rosterDrawerBody");
    if (body) {
      body.innerHTML = `<p class="muted">Roster did not load - try again.</p>`;
    }
  }
}

function closeRosterDrawer() {
  const drawer = document.getElementById("rosterDrawer");
  if (drawer) drawer.remove();
}

async function ensureRosterData_(week) {
  if (state.rosterByTeamId && state.rosterWeek === week && !state.rosterLoading) {
    return state.rosterByTeamId;
  }

  if (state.rosterLoading) {
    // Simple wait loop for a load already in flight.
    while (state.rosterLoading) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    if (state.rosterByTeamId && state.rosterWeek === week) return state.rosterByTeamId;
  }

  state.rosterLoading = true;
  try {
    const response = await api("espnRosters", { week });
    const map = {};
    (response.rosters || []).forEach((team) => {
      map[String(team.teamId)] = team;
    });
    state.rosterByTeamId = map;
    state.rosterWeek = week;
    return map;
  } finally {
    state.rosterLoading = false;
  }
}

function renderRosterDrawerBody_(entry, fallbackTeamName) {
  const body = document.getElementById("rosterDrawerBody");
  if (!body) return;

  if (!entry || !Array.isArray(entry.roster) || !entry.roster.length) {
    body.innerHTML = `<p class="muted">No roster data loaded for ${escapeHtml(fallbackTeamName || "this team")}.</p>`;
    return;
  }

  const starters = [];
  const bench = [];
  const ir = [];

  entry.roster.forEach((player) => {
    if (player.lineupSlot === "Bench") bench.push(player);
    else if (player.lineupSlot === "IR") ir.push(player);
    else starters.push(player);
  });

  starters.sort((a, b) => {
    const aIndex = ROSTER_STARTER_SLOT_ORDER.indexOf(a.lineupSlot);
    const bIndex = ROSTER_STARTER_SLOT_ORDER.indexOf(b.lineupSlot);
    return (aIndex < 0 ? 99 : aIndex) - (bIndex < 0 ? 99 : bIndex);
  });

  body.innerHTML = `
    ${renderRosterGroup_("Starters", starters)}
    ${renderRosterGroup_("Bench", bench)}
    ${renderRosterGroup_("IR", ir)}
  `;
}

function renderRosterGroup_(label, players) {
  if (!players.length) return "";

  return `
    <div class="roster-group">
      <h4>${escapeHtml(label)}</h4>
      ${players.map(renderRosterPlayerRow_).join("")}
    </div>
  `;
}

const INJURY_SHORTCODES = {
  QUESTIONABLE: "Q",
  DOUBTFUL: "D",
  OUT: "O",
  INJURY_RESERVE: "IR",
  INJURED_RESERVE: "IR",
  SUSPENSION: "SUS",
  PROBABLE: "P"
};

function injuryShortcode_(status) {
  const raw = String(status || "").trim().toUpperCase();
  if (!raw || raw === "ACTIVE" || raw === "NORMAL") return "";
  return INJURY_SHORTCODES[raw] || raw.slice(0, 2);
}

function renderRosterPlayerRow_(player) {
  const nflTeam = NFL_TEAM_ABBREV[player.proTeamId] || "";
  const injury = injuryShortcode_(player.injuryStatus);

  return `
    <div class="roster-player-row">
      <span class="roster-slot-tag">${escapeHtml(player.lineupSlot || "")}</span>
      <span class="roster-player-name">${escapeHtml(player.name || "Unknown")}</span>
      <span class="roster-player-team">${escapeHtml(nflTeam)}</span>
      ${injury ? `<span class="roster-injury-tag">${escapeHtml(injury)}</span>` : ""}
    </div>
  `;
}

/**
 * Managers on this team, with a tappable number when one is on file. The tel:
 * protocol is never shown - just "Name · number".
 */
function renderTeamContacts_(teamName) {
  const clean = String(teamName || "").trim().toLowerCase();
  if (!clean) return "";

  const managers = (state.appData?.managers || []).filter(
    (m) => String(m.teamName || "").trim().toLowerCase() === clean
  );

  if (!managers.length) return "";

  // Contacts now run full-width below the team name instead of being
  // squeezed into the top-right corner, so full names fit fine - no more
  // abbreviating to an initial.
  return managers
    .map((m) => {
      const rawName = String(m.manager || "").trim();
      if (!rawName) return "";
      const name = escapeHtml(rawName);
      const phone = String(m.phone || "").trim();

      const digits = escapeHtml(phone.replace(/[^\d+]/g, ""));
      const phonePart = phone
        ? ` <span class="team-contact-sep">&middot;</span> <a class="team-contact-phone" href="tel:${digits}">${escapeHtml(phone)}</a> <a class="team-contact-text" href="sms:${digits}" aria-label="Text ${name}">text</a>`
        : "";

      return `<div class="team-contact"><span class="team-contact-name">${name}</span>${phonePart}</div>`;
    })
    .filter(Boolean)
    .join("");
}

// v1.8.2 - Hall of Fame look: champ/runner-up get their thrones, last
// place gets the red tag, everyone else a plain rank number.
function renderStandingRow(row, isLast = false) {
  const managerLine = row.coManager ? `${row.manager} / ${row.coManager}` : row.manager;
  const rank = Number(row.finalRank) || 0;
  let badge = `<span class="hof-rank">${escapeHtml(row.finalRank || "")}</span>`;
  if (rank === 1) badge = `<img class="hof-rank-cup" src="assets/awards/championship-trophy.svg" alt="Champion">`;
  else if (rank === 2) badge = `<img class="hof-rank-cup" src="assets/awards/runner-up-trophy.svg" alt="Runner-up">`;
  else if (isLast) badge = `<span class="hof-rank hof-rank-last">Last</span>`;
  const cls = rank === 1 ? " is-champ" : rank === 2 ? " is-ru" : isLast ? " is-last" : "";

  return `
    <div class="modal-standing-row hof-st-row${cls}">
      ${badge}
      <div class="hof-st-main">
        <strong>${escapeHtml(row.teamName || "Team")}</strong>
        <span>${escapeHtml(managerLine || "")}</span>
      </div>
      <div class="hof-st-meta">
        <b>${escapeHtml(row.record || "")}</b>
        ${row.playoffFinish ? `<small>${escapeHtml(row.playoffFinish)}</small>` : ""}
      </div>
    </div>
  `;
}


const FEED_TRUNCATE_AT = 180;
const FEED_QUOTE_TRUNCATE_AT = 90;

function truncateForQuote_(text) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= FEED_QUOTE_TRUNCATE_AT) return clean;
  return clean.slice(0, FEED_QUOTE_TRUNCATE_AT).trimEnd() + "…";
}

/**
 * Chat-style timestamps: just the time for today, add the date for older
 * messages, add the year once it is a different one. Falls back to whatever
 * the backend sent if it cannot be parsed.
 */
function formatFeedTime_(raw) {
  const text = String(raw || "").trim();
  if (!text) return "";

  const parsed = new Date(text);
  if (isNaN(parsed.getTime())) return text;

  const now = new Date();
  const sameDay =
    parsed.getFullYear() === now.getFullYear() &&
    parsed.getMonth() === now.getMonth() &&
    parsed.getDate() === now.getDate();

  const time = parsed.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (sameDay) return time;

  const dateOpts = { month: "short", day: "numeric" };
  if (parsed.getFullYear() !== now.getFullYear()) dateOpts.year = "numeric";

  return `${parsed.toLocaleDateString([], dateOpts)}, ${time}`;
}

function renderFeed(posts) {
  if (!feedList) return;

  const wasAtBottom = isFeedAtBottom_();
  updateTrashUnreadBadge(posts);
  renderFeedPinned_(posts);

  feedList.innerHTML = "";

  const ordered = getFeedMessagesOldestFirst_(posts);
  if (!ordered.length) {
    feedList.innerHTML = `<p class="muted feed-empty">No trash yet. Be the first to talk shit.</p>`;
    return;
  }

  const byId = new Map();
  ordered.forEach((post) => {
    if (post.id) byId.set(post.id, post);
  });

  // "N new since last visit" divider: the cut is frozen when the tab opens so
  // the line does not jump around while reading.
  const cutIndex = getFeedUnreadCutIndex_(ordered);

  ordered.forEach((post, index) => {
    if (index === cutIndex) {
      const unreadCount = ordered.slice(cutIndex).filter((p) => !isMyPost_(p)).length;
      const divider = document.createElement("div");
      divider.className = "feed-new-divider";
      divider.innerHTML = `<span>${unreadCount} new since last visit</span>`;
      feedList.appendChild(divider);
    }

    feedList.appendChild(buildFeedRow_(post, byId));
  });

  if (wasAtBottom) scrollFeedToBottom_(false);
}

function buildReactionsBar_(post) {
  const mine = String(state.manager || "").trim();
  const reactions = Array.isArray(post.reactions) ? post.reactions : [];

  const chips = reactions
    .filter((r) => Array.isArray(r.reactors) && r.reactors.length)
    .map((r) => {
      const isMine = r.reactors.indexOf(mine) !== -1;
      const reactorNames = r.reactors.join(", ");
      return `<button type="button" class="feed-reaction-chip${isMine ? " mine" : ""}" data-emoji="${escapeHtml(r.emoji)}">
        <span class="feed-reaction-emoji">${escapeHtml(r.emoji)}</span>
        <span class="feed-reaction-count" data-reactors="${escapeHtml(reactorNames)}">${r.reactors.length}</span>
      </button>`;
    })
    .join("");

  if (!chips) return "";

  return `<div class="feed-reactions">${chips}</div>`;
}

function wireReactionsBar_(row, post) {
  const bar = row.querySelector(".feed-reactions");
  if (!bar) return;

  bar.addEventListener("click", (event) => event.stopPropagation());

  bar.querySelectorAll(".feed-reaction-chip").forEach((chip) => {
    const countEl = chip.querySelector(".feed-reaction-count");
    countEl?.addEventListener("click", (event) => {
      event.stopPropagation();
      const names = countEl.dataset.reactors || "";
      if (names) window.alert(`${chip.dataset.emoji} ${names}`);
    });

    chip.addEventListener("click", (event) => {
      if (event.target === countEl) return;
      toggleFeedReaction_(post.id, chip.dataset.emoji);
    });
  });
}

async function toggleFeedReaction_(postId, emoji) {
  if (!postId || !emoji) return;
  try {
    await api("toggleReaction", { manager: state.manager, pin: state.pin, postId, emoji });
    await refreshData(true);
  } catch (err) {
    window.alert("Could not react: " + (err.message || err));
  }
}

// Tap the bubble = reply (existing behavior). Long-press (touch) or
// right-click (desktop) = open a floating emoji palette to react instead.
function wireBubbleGestures_(row, post) {
  const bubble = row.querySelector(".feed-bubble");
  if (!bubble) return;

  const canReact = Boolean(post.id) && !post._pending;
  let longPressTimer = null;
  let longPressFired = false;
  let startX = 0;
  let startY = 0;

  const clearTimer = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  bubble.addEventListener("click", (event) => {
    if (longPressFired) {
      longPressFired = false;
      event.stopPropagation();
      return;
    }
    startFeedReply_(post);
  });

  if (!canReact) return;

  bubble.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    openReactionPalette_(bubble, post);
  });

  bubble.addEventListener(
    "touchstart",
    (event) => {
      if (!event.touches || event.touches.length !== 1) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      longPressFired = false;
      clearTimer();
      longPressTimer = setTimeout(() => {
        longPressFired = true;
        longPressTimer = null;
        openReactionPalette_(bubble, post);
      }, LONG_PRESS_MS);
    },
    { passive: true }
  );

  bubble.addEventListener(
    "touchmove",
    (event) => {
      if (!longPressTimer || !event.touches || !event.touches.length) return;
      const dx = Math.abs(event.touches[0].clientX - startX);
      const dy = Math.abs(event.touches[0].clientY - startY);
      if (dx > 10 || dy > 10) clearTimer();
    },
    { passive: true }
  );

  bubble.addEventListener("touchend", clearTimer);
  bubble.addEventListener("touchcancel", clearTimer);
}

function openReactionPalette_(bubble, post) {
  closeReactionPalette_();

  const emojis = state.reactionEmojis && state.reactionEmojis.length ? state.reactionEmojis : DEFAULT_REACTION_EMOJIS;
  const options = emojis
    .map((emoji) => `<button type="button" class="feed-reaction-floating-btn" data-emoji="${escapeHtml(emoji)}">${escapeHtml(emoji)}</button>`)
    .join("");

  const palette = document.createElement("div");
  palette.className = "feed-reaction-floating-palette";
  palette.innerHTML = options;
  bubble.appendChild(palette);
  state.openReactionPalette = palette;

  palette.querySelectorAll(".feed-reaction-floating-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFeedReaction_(post.id, btn.dataset.emoji);
      closeReactionPalette_();
    });
  });

  // Close on the next tap/click that lands outside the palette. Checking
  // containment (rather than closing on the very next touch/click, once)
  // avoids swallowing the tap on one of the palette's own emoji buttons.
  document.addEventListener("click", handleOutsideReactionPaletteClick_, true);
}

function handleOutsideReactionPaletteClick_(event) {
  if (!state.openReactionPalette) return;
  if (state.openReactionPalette.contains(event.target)) return;
  closeReactionPalette_();
}

function closeReactionPalette_() {
  if (state.openReactionPalette) {
    document.removeEventListener("click", handleOutsideReactionPaletteClick_, true);
    state.openReactionPalette.remove();
    state.openReactionPalette = null;
  }
}

function buildFeedRow_(post, byId) {
  const row = document.createElement("div");
  const isMine = String(post.manager || "").trim() === String(state.manager || "").trim();
  row.className =
    "feed-row" +
    (isMine ? " mine" : "") +
    (post.pinned ? " pinned" : "") +
    (post._pending ? " pending" : "");
  if (post.id) row.dataset.messageId = post.id;

  const message = String(post.message || "");
  const isExpanded = state.expandedFeedMessages.has(post.id);
  const needsTruncation = message.length > FEED_TRUNCATE_AT;
  const shown = needsTruncation && !isExpanded ? message.slice(0, FEED_TRUNCATE_AT).trimEnd() + "…" : message;

  // A reply carries a short quote of what it is answering, so a two-word
  // comeback still makes sense on its own.
  const parent = post.parentId ? byId.get(post.parentId) : null;
  const quoteBlock = parent
    ? `<button class="feed-quote" type="button" data-jump-to="${escapeHtml(parent.id)}">
         <span class="feed-quote-author">${escapeHtml(displayPoster(parent))}</span>
         <span class="feed-quote-text">${escapeHtml(truncateForQuote_(parent.message))}</span>
       </button>`
    : "";

  row.innerHTML = `
    <div class="feed-row-main">
      <span class="feed-avatar" aria-hidden="true">${escapeHtml(getInitials_(post))}</span>
      <div class="feed-bubble">
        <div class="feed-meta">
          <b>${escapeHtml(displayPoster(post))}</b>
          <span class="feed-time">${escapeHtml(formatFeedTime_(post.timestamp))}</span>
          ${post.pinned ? `<span class="feed-pin-tag">Pinned</span>` : ""}
        </div>
        ${quoteBlock}
        <p class="feed-message">${escapeHtml(shown)}</p>
        ${needsTruncation ? `<button class="feed-more-btn" type="button">${isExpanded ? "Show less" : "More"}</button>` : ""}
        ${post.id && !post._pending ? buildReactionsBar_(post) : ""}
      </div>
    </div>
  `;

  const jumpBtn = row.querySelector(".feed-quote");
  if (jumpBtn) {
    jumpBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      jumpToFeedMessage_(jumpBtn.dataset.jumpTo);
    });
  }

  const moreBtn = row.querySelector(".feed-more-btn");
  if (moreBtn) {
    moreBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      if (state.expandedFeedMessages.has(post.id)) state.expandedFeedMessages.delete(post.id);
      else state.expandedFeedMessages.add(post.id);
      renderFeed(state.appData?.trash || []);
    });
  }

  // Tap the bubble to reply. Long-press (touch) or right-click (desktop)
  // opens a floating emoji palette to react instead.
  wireBubbleGestures_(row, post);

  wireReactionsBar_(row, post);

  // A message still in flight has no real id yet, so it cannot be pinned,
  // hidden, or replied to until the server confirms it.
  if (isCommissioner_() && post.id && !post._pending) {
    const actions = document.createElement("div");
    actions.className = "feed-admin-actions";

    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = "feed-admin-btn";
    pinBtn.textContent = post.pinned ? "Unpin" : "Pin";
    pinBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      if (pinBtn.disabled) return;
      pinBtn.disabled = true;
      pinBtn.classList.add("is-loading");
      pinFeedPost_(post.id, !post.pinned).finally(() => {
        // On success this button gets replaced by a fresh render anyway;
        // this only matters if it's still on screen (e.g. after an error).
        if (document.body.contains(pinBtn)) {
          pinBtn.disabled = false;
          pinBtn.classList.remove("is-loading");
        }
      });
    });

    const hideBtn = document.createElement("button");
    hideBtn.type = "button";
    hideBtn.className = "feed-admin-btn danger";
    hideBtn.textContent = "Hide";
    hideBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      confirmHideTrashPost_(post.id);
    });

    actions.appendChild(pinBtn);
    actions.appendChild(hideBtn);
    row.appendChild(actions);
  }

  return row;
}

function renderFeedPinned_(posts) {
  const wrap = document.getElementById("feedPinned");
  if (!wrap) return;

  const pinned = (Array.isArray(posts) ? posts : []).filter((post) => post.pinned);
  if (!pinned.length) {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  wrap.innerHTML = pinned
    .map(
      (post) => `
        <button class="feed-pinned-item" type="button" data-jump-to="${escapeHtml(post.id)}">
          <span class="feed-pin-icon" aria-hidden="true">📌</span>
          <span class="feed-pinned-text"><b>${escapeHtml(displayPoster(post))}:</b> ${escapeHtml(post.message || "")}</span>
        </button>
      `
    )
    .join("");

  wrap.querySelectorAll(".feed-pinned-item").forEach((item) => {
    item.addEventListener("click", () => jumpToFeedMessage_(item.dataset.jumpTo));
  });
}

function getFeedMessagesOldestFirst_(posts) {
  return getTrashPostsNewestFirst_(posts).slice().reverse();
}

function getFeedUnreadCutIndex_(ordered) {
  if (!state.feedUnreadCutKey) return -1;

  const index = ordered.findIndex((post) => post._trashKey === state.feedUnreadCutKey);
  // The cut sits directly after the last message that had already been seen.
  if (index < 0 || index === ordered.length - 1) return -1;

  const cut = index + 1;

  // Only somebody else's message counts as "new". If everything after the cut
  // is your own, there is nothing to mark.
  const hasOtherPeoplesMessages = ordered.slice(cut).some((post) => !isMyPost_(post));
  return hasOtherPeoplesMessages ? cut : -1;
}

function jumpToFeedMessage_(messageId) {
  if (!messageId) return;
  const target = feedList?.querySelector(`[data-message-id="${CSS.escape(messageId)}"]`);
  if (!target) return;

  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.add("feed-row-flash");
  setTimeout(() => target.classList.remove("feed-row-flash"), 1200);
}

function isFeedAtBottom_() {
  if (!feedScroll) return true;
  const slack = 80;
  return feedScroll.scrollHeight - feedScroll.scrollTop - feedScroll.clientHeight < slack;
}

function scrollFeedToBottom_(smooth) {
  if (!feedScroll) return;
  feedScroll.scrollTo({ top: feedScroll.scrollHeight, behavior: smooth ? "smooth" : "auto" });
}

function getInitials_(post) {
  const source = String(post.manager || post.teamName || "?").trim();
  if (!source) return "?";
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function startFeedReply_(post) {
  if (!post || !post.id || post._pending) return;

  state.feedReplyToId = post.id;

  const chip = document.getElementById("feedReplyChip");
  const chipText = document.getElementById("feedReplyChipText");
  if (chip && chipText) {
    chipText.textContent = `↩ Replying to ${displayPoster(post)}`;
    chip.classList.remove("hidden");
  }

  document.getElementById("feedInput")?.focus();
}

function clearFeedReply() {
  state.feedReplyToId = "";
  document.getElementById("feedReplyChip")?.classList.add("hidden");
}

function setupFeedComposer_() {
  const input = document.getElementById("feedInput");
  if (!input) return;

  // Auto-grow from one line up to roughly four before it starts scrolling.
  const grow = () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 108) + "px";
  };

  input.addEventListener("input", grow);

  // Enter sends on a real keyboard; Shift+Enter still breaks the line. Phones
  // and tablets keep the Send button - their Return key must stay a newline.
  const hasRealKeyboard = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (hasRealKeyboard) {
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" || event.shiftKey) return;
      event.preventDefault();
      sendFeedMessage();
    });
  }

  input.addEventListener("focus", () => {
    // On mobile the keyboard opening shrinks the viewport; give it a beat and
    // then make sure the newest message is still in view.
    setTimeout(() => scrollFeedToBottom_(false), 250);
  });
}

async function pinFeedPost_(postId, shouldPin) {
  if (!postId) return;
  // A same-region round trip can finish in well under 200ms, too fast for
  // the loading spinner to actually register - hold the spinner up for a
  // minimum stretch so the click always reads as "doing something."
  const startedAt = Date.now();

  try {
    await api("pinTrashPost", {
      manager: state.manager,
      pin: state.pin,
      id: postId,
      pinned: shouldPin ? "TRUE" : "FALSE"
    });
    await waitOutMinDelay_(startedAt, 350);
    await refreshData(true);
  } catch (err) {
    await waitOutMinDelay_(startedAt, 350);
    window.alert("Could not update pin: " + (err.message || err));
    await refreshData(true);
  }
}

function waitOutMinDelay_(startedAt, minMs) {
  const remaining = minMs - (Date.now() - startedAt);
  return remaining > 0 ? new Promise((resolve) => setTimeout(resolve, remaining)) : Promise.resolve();
}

function confirmHideTrashPost_(postId) {
  if (!postId) return;
  const confirmed = window.confirm("Hide this message? This can't be undone from the app.");
  if (!confirmed) return;
  hideTrashPost_(postId);
}

async function hideTrashPost_(postId) {
  // Optimistic UI: drop this one message immediately so the tap feels instant,
  // then reconcile with the server. Hide is per-message only - replies to a
  // hidden message stay in the feed.
  const before = state.appData?.trash || [];
  const optimistic = before.filter((p) => p.id !== postId);

  if (state.appData) state.appData.trash = optimistic;
  renderFeed(optimistic);
  renderShitShowPreview_(optimistic);

  try {
    await api("hideTrashPost", { manager: state.manager, pin: state.pin, id: postId });
    await refreshData(true);
  } catch (err) {
    window.alert("Could not hide message: " + (err.message || err));
    await refreshData(true);
  }
}

function updateTrashUnreadBadge(posts) {
  const badge = document.getElementById("trashUnreadBadge");
  if (!badge) return;

  const ordered = getTrashPostsNewestFirst_(posts);
  if (!ordered.length) {
    badge.classList.add("hidden");
    badge.textContent = "0";
    return;
  }

  if (state.currentTab === "trash" || !state.trashSeenKey) {
    markTrashSeen(posts);
    badge.classList.add("hidden");
    badge.textContent = "0";
    return;
  }

  const unread = countUnreadTrashPosts_(ordered);
  badge.textContent = unread > 9 ? "9+" : String(unread);
  badge.classList.toggle("hidden", unread < 1);
}

function markTrashSeen(posts) {
  // Never anchor "seen" to a message still in flight - its temporary id
  // disappears once the server confirms it, which would strand the marker.
  const latest = getTrashPostsNewestFirst_(posts).find((post) => !post._pending);
  if (!latest) return;

  state.trashSeenKey = latest._trashKey;
  try {
    localStorage.setItem(TRASH_SEEN_KEY, state.trashSeenKey);
  } catch (_) {
    // Local unread state is nice-to-have only.
  }
}

function isMyPost_(post) {
  const mine = String(state.manager || "").trim();
  if (!mine) return false;
  return String(post?.manager || "").trim() === mine;
}

function countUnreadTrashPosts_(orderedPosts) {
  let count = 0;

  for (const post of orderedPosts) {
    if (post._trashKey === state.trashSeenKey) break;
    // Your own messages are never "unread" - you just wrote them.
    if (!isMyPost_(post)) count += 1;
  }

  return count;
}

function getTrashPostsNewestFirst_(posts) {
  return (Array.isArray(posts) ? posts : [])
    .map((post, index) => {
      const decorated = {
        ...post,
        _sourceIndex: index,
        _timeValue: getPostTimeValue({ ...post, _sourceIndex: index })
      };
      decorated._trashKey = `${decorated._timeValue}|${decorated.id || index}|${decorated.timestamp || ""}`;
      return decorated;
    })
    .sort((a, b) => {
      if (a._timeValue !== b._timeValue) return b._timeValue - a._timeValue;
      return String(b.id || "").localeCompare(String(a.id || ""));
    });
}

function getPostTimeValue(post) {
  const raw = String(post.timestamp || "").trim();
  const parsed = raw ? Date.parse(raw) : NaN;
  if (!Number.isNaN(parsed)) return parsed;

  // Fallback: backend currently returns newest first, so reverse the source index.
  return Number.MAX_SAFE_INTEGER - (post._sourceIndex || 0);
}

function setButtonBusy(buttons, isBusy, label) {
  buttons.filter(Boolean).forEach((button) => {
    if (isBusy) {
      button.dataset.originalText = button.textContent;
      button.textContent = label || "Posting...";
      button.disabled = true;
      button.classList.add("is-busy");
    } else {
      button.textContent = button.dataset.originalText || button.textContent;
      button.disabled = false;
      button.classList.remove("is-busy");
    }
  });
}

async function sendFeedMessage() {
  const input = document.getElementById("feedInput");
  const status = document.getElementById("feedStatus");
  if (!input || !status) return;

  const message = input.value.trim();
  if (!message) {
    status.textContent = "Type something first.";
    return;
  }
  if (state.isPostingTrash) return;

  const parentId = state.feedReplyToId || "";

  // Clear the composer and drop the message into the feed right away. Waiting
  // on the round trip made shit talking feel sluggish.
  input.value = "";
  input.style.height = "auto";
  clearFeedReply();

  const pending = {
    id: "pending_" + Date.now(),
    timestamp: new Date().toString(),
    manager: state.manager,
    teamName: state.teamName,
    message,
    parentId,
    threadTitle: "",
    pinned: false,
    _pending: true
  };

  // The backend hands back newest-first, so a new message goes on the front.
  const withPending = [pending].concat(state.appData?.trash || []);
  if (state.appData) state.appData.trash = withPending;

  markTrashSeen(withPending);
  state.feedUnreadCutKey = state.trashSeenKey;
  renderFeed(withPending);
  renderShitShowPreview_(withPending);
  scrollFeedToBottom_(true);

  await submitTrashMessage({ message, parentId, status, pendingId: pending.id });
}

async function submitTrashMessage({ message, parentId = "", status, pendingId = "" }) {
  state.isPostingTrash = true;

  try {
    await api("submitTrashTalk", {
      manager: state.manager,
      pin: state.pin,
      message,
      parentId,
      threadTitle: ""
    });

    // Reconcile quietly - the real row replaces the pending one.
    await refreshData(true);
    if (status) status.textContent = "";
    return true;
  } catch (error) {
    // Pull the failed message back out of the feed and say so.
    if (state.appData && pendingId) {
      state.appData.trash = (state.appData.trash || []).filter((p) => p.id !== pendingId);
      renderFeed(state.appData.trash);
      renderShitShowPreview_(state.appData.trash);
    }
    if (status) status.textContent = "Send failed: " + error.message;
    return false;
  } finally {
    state.isPostingTrash = false;
  }
}

function cleanTeamName(m) {
  return String(m?.teamName || "").trim();
}

function displayPoster(post) {
  const team = String(post.teamName || "").trim();
  const manager = String(post.manager || "").trim();

  if (!team) return manager || "League";

  const duplicateTeam = (state.appData?.managers || [])
    .filter((m) => String(m.teamName || "").trim() === team).length > 1;

  if (duplicateTeam && manager) return `${team} (${managerInitials(manager)})`;
  return team;
}

function managerInitials(name) {
  return String(name || "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
}

function showTab(id) {
  state.currentTab = id;
  // Oracle button floats over the Shit Show composer's Send button and the
  // Hall of Fame banners - hide it on those two tabs.
  document.getElementById("botFabBtn")?.classList.toggle("hidden", id === "trash" || id === "champs");

  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  document.querySelectorAll(".bottom-nav button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === id);
  });

  if (id === "trash") {
    // Freeze where the "new since last visit" line sits before marking
    // everything read, so the divider stays put while reading.
    state.feedUnreadCutKey = state.trashSeenKey;
    markTrashSeen(state.appData?.trash || []);
    renderFeed(state.appData?.trash || []);
    updateTrashUnreadBadge(state.appData?.trash || []);
    // Let the tab finish becoming visible before measuring scroll height.
    setTimeout(() => scrollFeedToBottom_(false), 0);
    refreshData(true);
  }

  if (id === "commish") {
    closeCommishTool_();
    loadManagersAdmin_();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startAutoRefresh() {
  if (state.trashTimer) return;

  state.trashTimer = setInterval(() => {
    if (state.loggedIn && (state.currentTab === "trash" || state.currentTab === "home")) {
      refreshData(true);
    }
  }, AUTO_REFRESH_MS);
}

/**
 * JSONP API helper. Read-only actions get one retry after a network
 * error/timeout (not after a server "ok:false" answer).
 */
function api(action, params = {}) {
  return apiOnce_(action, params).catch((err) => {
    if (!err || !err.retryable || !RETRYABLE_API_ACTIONS.has(action)) throw err;
    return new Promise((resolve) => setTimeout(resolve, 1500)).then(() => apiOnce_(action, params));
  });
}

function apiOnce_(action, params = {}) {
  return new Promise((resolve, reject) => {
    const callbackName = "__fflApi_" + Date.now() + "_" + Math.random().toString(36).slice(2);
    const script = document.createElement("script");
    const url = new URL(APPS_SCRIPT_API_URL);

    url.searchParams.set("api", "1");
    url.searchParams.set("action", action);
    url.searchParams.set("callback", callbackName);

    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value == null ? "" : String(value));
    });

    const timeout = setTimeout(() => {
      cleanup();
      const err = new Error("API timeout");
      err.retryable = true;
      reject(err);
    }, 20000);

    window[callbackName] = (payload) => {
      cleanup();

      if (!payload || payload.ok === false) {
        reject(new Error(payload?.error || "API error"));
        return;
      }

      resolve(payload);
    };

    script.onerror = () => {
      cleanup();
      const err = new Error("Could not reach Apps Script API");
      err.retryable = true;
      reject(err);
    };

    script.src = url.toString();
    document.body.appendChild(script);

    function cleanup() {
      clearTimeout(timeout);
      delete window[callbackName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }
  });
}

function randomLoadingLine() {
  const lines = [
    "Loading league drama…",
    "Counting excuses…",
    "Roster still mid…",
    "Opening trash talk…",
    "Checking bad decisions…",
    "Judging your bench…",
    "Finding your L…",
    "Warming up shit talk…",
    "Checking waiver regrets…",
    "Polishing last place…",
    "Loading weak rosters…",
    "Auditing your Ls…",
    "Summoning bad trades…",
    "Reviewing poor choices…",
    "Checking bench sadness…",
    "Loading fake confidence…",
    "Preparing excuses…",
    "Scanning draft trauma…",
    "Ranking bad takes…",
    "Finding playoff lies…",
    "Checking toilet bowl odds…",
    "Loading your weak ass roster…",
    "Lowest score doesn\u2019t win…",
    "You suck, one sec…",
    "Should\u2019ve autodrafted…",
    "Your team sucks, hang tight…",
    "Confirming you\u2019re still trash…",
    "Your GM license got revoked…",
    "Roster so bad it\u2019s illegal…",
    "Buffering your excuses…",
    "Your bye week never ends…",
    "Coaching staff quit again…",
    "Waiver wire is laughing at you…",
    "Still not a playoff team…",
    "Somehow worse than last week…"
  ];

  let lastLine = "";
  try {
    lastLine = localStorage.getItem(LAST_LOADING_LINE_KEY) || "";
  } catch (error) {}

  const choices = lines.length > 1 ? lines.filter((line) => line !== lastLine) : lines;
  const nextLine = choices[Math.floor(Math.random() * choices.length)] || lines[0];

  try {
    localStorage.setItem(LAST_LOADING_LINE_KEY, nextLine);
  } catch (error) {}

  return nextLine;
}

function setLoginBusy(isBusy, message) {
  loginScreen.classList.toggle("auto-loading", isBusy);
  loginManagerSelect.disabled = isBusy;
  loginPinInput.disabled = isBusy;
  enterBtn.disabled = isBusy;
  clearBtn.disabled = isBusy;

  if (message) setLoginStatus(message, isBusy ? "loading" : "");
}

function updateClearSavedVisibility() {
  const hasSaved = Boolean(localStorage.getItem("managerName") && localStorage.getItem("managerPin"));
  clearBtn.classList.toggle("hidden", !hasSaved);
}

function setLoginStatus(message, kind = "") {
  loginStatus.textContent = message;
  if (kind) {
    loginStatus.dataset.kind = kind;
  } else {
    delete loginStatus.dataset.kind;
  }
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
