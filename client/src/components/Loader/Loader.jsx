export default function Loader({ fullPage = false }) {
  return (
    <div className={fullPage ? 'loader-wrap full' : 'loader-wrap'}>
      <div className="spinner" aria-label="Loading" />
    </div>
  );
}
