import { createFileRoute } from "@tanstack/react-router"
import Retriv from "../components/Retriv"

export const Route = createFileRoute("/retriv")({ component: RetrivPage })

function RetrivPage() {
  return <Retriv />
}
