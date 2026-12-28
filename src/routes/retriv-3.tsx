import { createFileRoute } from "@tanstack/react-router"
import Retriv_3 from "../components/Retriv_3"

export const Route = createFileRoute("/retriv-3")({ component: Retriv3Page })

function Retriv3Page() {
  return <Retriv_3 />
}
