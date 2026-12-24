import { createFileRoute } from "@tanstack/react-router"
import EcosystemVnf from "../components/EcosystemVnf"

export const Route = createFileRoute("/")({ component: IndexPage })

function IndexPage() {
  return <EcosystemVnf />
}
