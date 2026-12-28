const STEPS = 6;

// Six green strips that drop away once, when the site first opens.
// Pure CSS (see globals.css), so the page is never left covered if scripts are slow or blocked.
const StairTransition = () => {
  return (
    <div aria-hidden="true" className="stairs fixed inset-0 z-40 flex pointer-events-none overflow-hidden">
      {[...Array(STEPS)].map((_, index) => (
        <div
          key={index}
          className="h-full w-full bg-ring"
          style={{ animationDelay: `${(STEPS - index - 1) * 60}ms` }}
        />
      ))}
    </div>
  );
};

export default StairTransition;
