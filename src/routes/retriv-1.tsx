import { createFileRoute } from "@tanstack/react-router"
import Retriv_1 from "../components/Retriv_1"

export const Route = createFileRoute("/retriv-1")({ component: Retriv1Page })

function Retriv1Page() {
  return <Retriv_1 />
}
