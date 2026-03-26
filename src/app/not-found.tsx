import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      actionHref="/"
      actionLabel="Повернутися на головну"
      description="Сторінка, яку ви шукаєте, не знайдена. Можливо, трек або артист більше недоступний у Audius."
      title="404: маршрут не знайдено"
    />
  );
}
