import Badge from "./Badge"

export default {
  title: "Components/Badge",
  component: Badge
}

export const Default = () => <Badge>Default</Badge>
export const Success = () => <Badge variant="success">Active</Badge>
export const Warning = () => <Badge variant="warning">Pending</Badge>
export const Danger = () => <Badge variant="danger">Error</Badge>