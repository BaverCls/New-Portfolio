import { useI18n } from '../i18n/useI18n';

export default function StatusTag({ status }) {
  const { t } = useI18n();
  return status ? <span className={`state s-${status}`}>{t.states[status]}</span> : null;
}
