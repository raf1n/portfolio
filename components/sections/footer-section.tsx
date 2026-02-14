const FooterSection = () => {
  return (
    <div className="py-8 border-t border-border/50 bg-background/50 backdrop-blur-sm relative z-10">
      <div className="container mx-auto px-6 text-center">
        <p className="text-muted-foreground text-sm font-mono">
          © {new Date().getFullYear()} Rahim Uddin Rafin.
        </p>
      </div>
    </div>
  );
};

export default FooterSection;
