import Button from "../src/components/Button/Button.tsx"

export default {
  title: "Components/Button",
  component: Button
}

export const Primary = () => <Button>Primary</Button>
export const Secondary = () => <Button variant="secondary">Secondary</Button>
export const Danger = () => <Button variant="danger">Danger</Button>