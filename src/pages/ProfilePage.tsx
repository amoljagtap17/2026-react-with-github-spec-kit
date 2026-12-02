import ErrorState from "../components/common/ErrorState";
import LoadingState from "../components/common/LoadingState";
import PageHeading from "../components/common/PageHeading";
import ProfileCard from "../features/profile/ProfileCard";
import { useProfile } from "../features/profile/hooks";

export default function ProfilePage() {
  const { data, isPending, isError, refetch } = useProfile();

  return (
    <>
      <PageHeading title="Profile" subtitle="The person behind the posts." />
      {isPending ? (
        <LoadingState variant="profile" />
      ) : isError ? (
        <ErrorState
          message="Profile details are unavailable right now."
          onRetry={() => refetch()}
        />
      ) : (
        <ProfileCard profile={data} />
      )}
    </>
  );
}
