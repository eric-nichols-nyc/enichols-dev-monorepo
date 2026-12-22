import { PortfolioChatProvider } from "@/contexts/chat-context";
import { Chat } from "@/features/chat-ui/components/chat";
import { getAdminNavLink } from "@/features/project-publisher/lib/get-admin-nav-link";

export const dynamic = "force-dynamic";

const HomePage = async () => {
  const adminNavLink = await getAdminNavLink();

  return (
    <PortfolioChatProvider>
      <Chat adminNavLink={adminNavLink} />
    </PortfolioChatProvider>
  );
};

export default HomePage;
