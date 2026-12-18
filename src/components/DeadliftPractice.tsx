import { useId, useState } from "react";
import { earnDeadliftMedal } from "../domain/deadlift";

export default function DeadliftPractice() {
  const lastSetRepsId = useId();
  const [lastReps, setLastReps] = useState<number | "">(6);
  const finalSetReps = lastReps === "" ? 0 : lastReps;
  const sets = [8, 8, finalSetReps].map((reps) => ({
    kg: 55,
    reps,
    controlled: true,
  }));
  const remainingReps = Math.max(0, 8 - finalSetReps);

  return (
    <section aria-labelledby="deadlift-heading">
      <header>
        LEVEL 43 <span>demo</span>
      </header>
      <h2 id="deadlift-heading">Deadlift</h2>
      <p>55kg - Three controlled working sets</p>
      <section>
        {sets.map((set, index) => (
          <div key={index}>
            Set {index + 1}
            <strong>{set.reps} reps</strong>
          </div>
        ))}
      </section>
      <label htmlFor={lastSetRepsId}>Adjust the final set</label>
      <input
        id={lastSetRepsId}
        type="number"
        min="0"
        step="1"
        value={lastReps}
        onChange={(event) =>
          setLastReps(
            event.currentTarget.value === ""
              ? ""
              : event.currentTarget.valueAsNumber,
          )
        }
      />
      <output>
        {earnDeadliftMedal(sets, 55)
          ? "Bronze and Silver earned"
          : `${remainingReps} more ${remainingReps === 1 ? "rep" : "reps"} for Bronze and Silver`}
      </output>
    </section>
  );
}
