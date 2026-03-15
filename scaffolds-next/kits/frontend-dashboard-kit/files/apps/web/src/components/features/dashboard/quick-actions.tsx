const actions = [
  {
    title: "Create a feature spec",
    description: "Define your first product feature with a structured spec.",
    icon: "📋",
  },
  {
    title: "Wire navigation",
    description: "Connect your domain-specific routes to the sidebar.",
    icon: "🧭",
  },
  {
    title: "Add real metrics",
    description: "Replace placeholder cards with live data from your API.",
    icon: "📊",
  },
];

export function QuickActions() {
  return (
    <div className="card card-body h-full">
      <div className="section-label">Getting Started</div>
      <div className="space-y-3 mt-3">
        {actions.map((action) => (
          <button
            key={action.title}
            className="w-full flex items-start gap-4 rounded-xl p-4 text-left transition-all hover:bg-muted group"
          >
            <span className="text-2xl mt-0.5 group-hover:scale-110 transition-transform">{action.icon}</span>
            <div>
              <span className="text-body-sm font-semibold text-foreground">{action.title}</span>
              <p className="text-body-sm text-muted-foreground mt-0.5">{action.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
