import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./AllTopics.module.css";

/** Small link from a topic page back to the FAQ hub. */
export function AllTopics() {
  return (
    <Link href="/faq" className={styles.link}>
      <ArrowLeft size={16} aria-hidden />
      All topics
    </Link>
  );
}
