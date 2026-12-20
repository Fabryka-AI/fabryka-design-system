import { Button } from "@fabryka-ai/design-system/components/Button";
import { Card } from "@fabryka-ai/design-system/components/Card";
import { Checkbox } from "@fabryka-ai/design-system/components/Checkbox";
import { PromoBand } from "@fabryka-ai/design-system/components/PromoBand";
import { IconButton } from "@fabryka-ai/design-system/components/IconButton";
import { Input } from "@fabryka-ai/design-system/components/Input";
import { Radio } from "@fabryka-ai/design-system/components/Radio";
import { SectionMarker } from "@fabryka-ai/design-system/components/SectionMarker";
import { Select } from "@fabryka-ai/design-system/components/Select";
import { StatusBadge } from "@fabryka-ai/design-system/components/StatusBadge";
import { Switch } from "@fabryka-ai/design-system/components/Switch";
import { Tabs } from "@fabryka-ai/design-system/components/Tabs";
import { Tag } from "@fabryka-ai/design-system/components/Tag";

export const components = (
  <Card label="Controls">
    <SectionMarker title="Controls" />
    <PromoBand kicker="Community" title="Meet" icon={<svg aria-hidden="true" />} actions={<a href="/x">Join</a>} headingLevel={3}>Text</PromoBand>
    <Button href="/settings" disabled>Settings</Button>
    <IconButton icon={<svg />} label="Copy" />
    <Tag>Test</Tag>
    <StatusBadge label="Ready" />
    <Input size="sm" prefix={<span>$</span>} aria-describedby="hint" />
    <Select size="lg" options={["Production"]} />
    <Checkbox label="Remember me" />
    <Radio name="environment" options={["Production"]} />
    <Switch label="Autosave" />
    <Tabs tabs={["Production"]} aria-label="Environment" renderPanel={(value) => <p>{value}</p>} />
  </Card>
);
