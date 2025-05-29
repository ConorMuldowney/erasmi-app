import { Main } from '@/features';
import { ResizableLayout } from '@/components/layouts';

export default function Home() {
  return (
    <div className="w-screen h-screen">
      <ResizableLayout
        direction="horizontal"
        minSizePercent={5}
        sections={[
          <Main />,
          
        ]}
      />
    </div>
  );
}
