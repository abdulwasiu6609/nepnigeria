import Skeleton from "@/app/components/skeleton";
import { covid } from "@/app/data/data";

export default function Covid() {
  return <Skeleton data={covid} title="Covid-19 and Beyond" />;
}
