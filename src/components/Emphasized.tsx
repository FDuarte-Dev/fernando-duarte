import styles from './Emphasized.module.css';

// Numbers with a % or x suffix ("95%", "20x") are the measurable results; make them scannable.
const METRIC = /(\d+(?:\.\d+)?(?:%|x))/g;

/** Renders text with measurable results (e.g. `95%`, `20x`) highlighted. */
export function Emphasized({ text }: { text: string }) {
  return (
    <>
      {text.split(METRIC).map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className={styles.metric}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
