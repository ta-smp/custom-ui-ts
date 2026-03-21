import { Card, CardHeader, CardContent, CardFooter } from "./"

export default {
  title: "Components/Card"
}

export const Default = () => (
  <Card>
    <CardHeader>User Profile</CardHeader>

    <CardContent>
      This is a reusable card component used for layout content.
    </CardContent>

    <CardFooter>
      <button>Action</button>
    </CardFooter>
  </Card>
)