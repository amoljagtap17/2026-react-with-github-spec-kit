import ErrorState from "../common/ErrorState";

export default function RouteError() {
  return (
    <ErrorState
      message="An unexpected error occurred. Please try reloading the page."
      onRetry={() => window.location.reload()}
    />
  );
}
