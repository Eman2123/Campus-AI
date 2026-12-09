# Planner, scheduler, and reminders

The planner turns deadlines into study sessions that can be reviewed in the calendar. Reminder and digest jobs notify students about upcoming work.

## Design considerations
- Store timestamps consistently and convert to the student's timezone for display.
- Make scheduled jobs idempotent so retries do not send duplicate messages.
- Record delivery outcomes without storing unnecessary message content.
- Handle missing email-provider configuration as a visible degraded state.
- Keep calendar export data consistent with the saved schedule.

## Deployment
An in-process scheduler runs only while its application process is alive. A sleeping or scaled-to-zero host can delay jobs. Multi-instance deployments need a single scheduler leader or an external job queue to avoid duplicate execution.