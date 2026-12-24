import { createFileRoute } from "@tanstack/react-router"
import EcosystemVnf from "../components/EcosystemVnf"

export const Route = createFileRoute("/ecosystem-vnf")({ component: EcosystemVnfPage })

function EcosystemVnfPage() {
  return <EcosystemVnf />
}
