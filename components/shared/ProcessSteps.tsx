import { RegistrationMark } from "@/components/motion/RegistrationMark";

export function ProcessSteps({
  steps,
  numbered = false,
}: {
  steps: Array<{ step: string; detail: string }>;
  numbered?: boolean;
}) {
  return (
    <ol className={`process-steps ${numbered ? "process-steps--numbered" : ""}`}>
      {steps.map((item, index) => (
        <li className="process-step" key={item.step}>
          <div className="process-step__marker">
            <RegistrationMark />
            <span className="mono">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="process-step__copy">
            <h3>{item.step}</h3>
            <p>{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
