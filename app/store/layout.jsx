import StoreLayout from "@/components/store/StoreLayout";
import { Show, SignIn } from "@clerk/nextjs";

export const metadata = {
  title: "NexCart- Store Dashboard",
  description: "NexCart Store Dashboard",
};
const RootStorelayout = ({ children }) => {
  return (
    <>
      <Show when={"signed-in"}>
        <StoreLayout>{children}</StoreLayout>
      </Show>
      <Show when={"signed-out"}>
        <div className="min-h-screen flexCenter">
          <SignIn fallbackRedirectUrl="/store" routing="hash" />
        </div>
      </Show>
    </>
  );
};

export default RootStorelayout;
