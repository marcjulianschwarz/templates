import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./component";
import { Button } from "../button/component";

/** Card concept — a token-driven surface container with slots and variants. */
export default function CardPreview() {
  return (
    <div className="flex flex-col gap-ui-l">
      {/* Full anatomy: header + content + footer */}
      <div className="grid gap-ui-m sm:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Raised card</CardTitle>
              <CardDescription>The default surface with a soft shadow.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            Sits above the page on <code>surface-raised</code> with a hairline border
            and <code>shadow-normal</code>. Good for the common case.
          </CardContent>
          <CardFooter>
            <Button variant="primary">Confirm</Button>
            <Button variant="ghost">Cancel</Button>
          </CardFooter>
        </Card>

        <Card interactive variant="outlined">
          <CardHeader>
            <div>
              <CardTitle>Interactive</CardTitle>
              <CardDescription>Whole card is clickable.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            Hover to see the lift + border emphasis. Use for cards that navigate or
            select.
          </CardContent>
        </Card>
      </div>

      {/* Variants at a glance */}
      <div className="grid gap-ui-m sm:grid-cols-2 lg:grid-cols-4">
        <Card variant="raised">
          <CardTitle>Raised</CardTitle>
          <CardDescription>Shadow, floats off page.</CardDescription>
        </Card>
        <Card variant="outlined">
          <CardTitle>Outlined</CardTitle>
          <CardDescription>Border only, flat.</CardDescription>
        </Card>
        <Card variant="sunken">
          <CardTitle>Sunken</CardTitle>
          <CardDescription>Inset well, recedes.</CardDescription>
        </Card>
        <Card variant="ghost">
          <CardTitle>Ghost</CardTitle>
          <CardDescription>No chrome, spacing only.</CardDescription>
        </Card>
      </div>
    </div>
  );
}
