import { createFileRoute } from "@tanstack/react-router"
import Retriv_2 from "../components/Retriv_2"

export const Route = createFileRoute("/retriv-2")({ component: Retriv2Page })

function Retriv2Page() {
  return <Retriv_2 />
}
