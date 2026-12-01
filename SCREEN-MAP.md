# Campus Pace screen acceptance checklist

Each source PDF page maps to a view in `App.jsx`. Perform these checks in a fresh browser after `npm install && npm run dev`. Use the in-app controls; reset in Profile → Privacy & units to repeat onboarding.

| PDF | Route | Acceptance check / exit |
|---:|---|---|
| 1 | splash | Logo visible; animated transition to Welcome on first launch; skip works |
| 2 | welcome | Get started → goal |
| 3 | goal | Continue → level; Back → welcome |
| 4 | level | Select one routine; Continue enables → availability |
| 5 | availability | Change days; invalid days show error; college/exam links open commitments; Build my week → review |
| 6 | college | Edit hours/date/notes; Save returns to caller; Cancel discards draft |
| 7 | review | Session detail links return to review; Edit availability returns; Confirm opens Today or Plan |
| 8 | today | Four tabs, workout, notification, energy and reschedule controls; counts update |
| 9 | plan | Tap each planned session; Edit college week → adjust; pending opens Pending |
| 10 | adjust | Choose valid days → review → confirm; Cancel returns; completed sessions retained |
| 11 | easy | Correct 25 min and 5/15/5 stages; Start/Move/Back |
| 12 | short | Correct 20 min and 5/10/5 stages; Start/Move/Back |
| 13 | long | Correct 40 min and 5/30/5 stages; Start/Move/Back |
| 14 | active | Timer advances; Pause or Finish & log; back pauses |
| 15 | paused | Timer stops; Resume or Finish & log; back returns Today with unfinished run |
| 16 | log | Validate numbers; enter duration/distance/effort/note; Save → complete; Discard confirmation; back → paused |
| 17 | complete | Correct distance/duration; Progress and Today exits |
| 18 | energy | Rest today → pending; Move this run → move; Back to Today |
| 19 | move | Choose available slot → review-move; No suitable time → pending; Cancel returns |
| 20 | review-move | Choose another time returns; Confirm move updates same session, Plan exit |
| 21 | pending | Find a new time, View weekly plan, Done; session remains visible |
| 22 | progress | Actual logs and counts; Journal/Race links and bottom tabs |
| 23 | journal | Latest note; Add reflection → editor; Back to progress |
| 24 | reflection | Type note, Save returns and persists; empty note validation; Cancel discards |
| 25 | race | Checklist opens; return to caller Progress or Profile |
| 26 | checklist | Date optional; toggle checklist items; review plan or return to race goal |
| 27 | profile | Goal, days, reminders, privacy and recovery links; tabs |
| 28 | reminders | Toggle and select lead time; Save and Cancel return to originating page |
| 29 | privacy | Done returns; reset asks confirmation and clears local data |
| 30 | notifications | Upcoming workout; preference link and Back to Today |

## Cross-screen checks

1. Complete one run and verify Today, Plan, Progress and Journal agree. Start another, pause, refresh, resume. Try discarding an unsaved session.
2. Reschedule a pending run and verify the old time is replaced, not duplicated. Set college end to 6:50 PM and verify weekday sessions become pending when there is no suitable slot. Adjust availability and confirm completed logs remain intact.
3. Refresh after saving preferences, a journal note and race checklist; verify local state persists. Reset app data and verify onboarding returns.
4. Test at 393 × 852, 320 × 667, a larger phone, and desktop. Verify scrolling, visible bottom actions, keyboard navigation, reduced motion, and no console errors or missing images.

The above is an acceptance plan, not a claim that all 30 browser views passed. Automated Node logic tests cover the training-state functions; the browser and production build still need to be verified on your machine.
