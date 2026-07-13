import { SCHEDULER_ICONS } from "./schedulerIcons";

const SCHEDULERS: { name: string; icon: string }[] = [
  { name: "Slurm", icon: "slurm" },
  { name: "AWS Batch", icon: "aws-batch" },
  { name: "Kubernetes", icon: "kubernetes" },
  { name: "LSF", icon: "lsf" },
  { name: "SGE", icon: "sge" },
  { name: "PBS/Torque", icon: "pbs" },
  { name: "Google Life Sciences", icon: "google-life-sciences" },
  { name: "Local", icon: "local" },
];

export function SchedulerPills() {
  return (
    <div className="flex flex-wrap gap-2">
      {SCHEDULERS.map((s) => {
        const icon = SCHEDULER_ICONS[s.icon];
        return (
          <span key={s.name} className="pill">
            <svg
              width="15"
              height="15"
              viewBox={icon.vb}
              aria-hidden="true"
              className="shrink-0"
              fill="currentColor"
              dangerouslySetInnerHTML={{ __html: icon.body }}
            />
            {s.name}
          </span>
        );
      })}
    </div>
  );
}
