import { useState } from "react";
import { Tabs, TabList, Tab, TabPanel } from "./component";

/** Tabs concept — a token-driven, keyboard-navigable tab selector. */
export default function TabsPreview() {
  const [tab, setTab] = useState("overview");
  return (
    <div className="w-full max-w-md">
      <Tabs value={tab} onValueChange={setTab}>
        <TabList aria-label="Project sections">
          <Tab value="overview">Overview</Tab>
          <Tab value="activity">Activity</Tab>
          <Tab value="settings">Settings</Tab>
          <Tab value="archived" disabled>
            Archived
          </Tab>
        </TabList>

        <TabPanel value="overview">
          <p className="text-ui-m text-ui-secondary">
            A high-level summary lives here. Use arrow keys to move between tabs.
          </p>
        </TabPanel>
        <TabPanel value="activity">
          <p className="text-ui-m text-ui-secondary">
            The activity feed shows recent changes.
          </p>
        </TabPanel>
        <TabPanel value="settings">
          <p className="text-ui-m text-ui-secondary">
            Settings and preferences are configured on this panel.
          </p>
        </TabPanel>
      </Tabs>
    </div>
  );
}
