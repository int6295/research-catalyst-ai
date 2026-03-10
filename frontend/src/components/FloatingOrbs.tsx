const FloatingOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-[120px] animate-float-1" />
    <div className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full bg-secondary/20 blur-[120px] animate-float-2" />
    <div className="absolute bottom-1/4 left-1/2 w-72 h-72 rounded-full bg-success/20 blur-[100px] animate-float-3" />
  </div>
);

export default FloatingOrbs;
