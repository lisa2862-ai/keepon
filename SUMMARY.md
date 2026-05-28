# 스터디루틴 — Summary

## How to Run

```bash
cd /Users/yuri/.openclaw/workspace/studyroutine && npm run dev
```

Then open http://localhost:5173 in a browser.

## Screens Implemented (12/12)

1. **Onboarding** — App intro with name, subtitle, and 시작하기 button
2. **MemberSetup** — Name input + student/adult toggle
3. **Diagnosis** — 5-question study style quiz with progress bar
4. **DiagnosisResult** — Shows detected style, description, and a practical tip
5. **Home** — Greeting, visit/pass stats, weekly direction, today goal, challenge progress bar, quick action buttons
6. **TodayGoal** — Textarea with 100-char limit and counter, saves to state → back to Home
7. **Checkout** — 4 multiple-choice questions + optional memo textarea
8. **Satisfaction** — 만족했어요 / 불편했어요 branch
9. **ReviewRequest** — Thank-you screen with review CTA and 다음에 할게요 skip
10. **Complaint** — Category selector (6 options) + text area → confirmation screen on submit
11. **WeeklyReport** — Mock stats grid, flow points, next-week recommendations, closing comment card
12. **MyPage** — Profile, pass info, style summary, rediagnose + reset buttons

## State

- **Location:** `src/hooks/useAppState.ts`
- **Persistence:** `localStorage` under key `studyroutine:v1`
- **Shape:** `AppState` in `src/types.ts` — name, memberType, studyStyle, todayGoal, weekVisits, checkoutAnswers, complaints[], onboardingDone

## Mock Data

- `src/data/mockUser.ts` — visit count, remaining hours, expiration date, challenge progress
- `src/data/diagnosis.ts` — 5 questions, 3 options each, style scoring logic, style descriptions & tips

## Navigation

- Single `currentScreen` state in `App.tsx`, no router library
- Bottom tab bar shown only on main screens (홈/목표/리포트/불편신고/내정보)
- Hidden on onboarding, setup, diagnosis, checkout, satisfaction, review flows

## Deviations / Notes

- Weekly report uses mock data (no real checkout history aggregation — by design, app is demo/MVP)
- Complaint screen reuses for both "불편했어요" branch from Satisfaction and direct tab navigation
- `npm run build` passes cleanly (tsc + vite, 0 errors)
