import TabSwitcher from '../TabSwitcher';

export default function TabSwitcherExample() {
  return (
    <TabSwitcher onTabChange={(tab) => console.log('Tab changed to:', tab)} />
  );
}
