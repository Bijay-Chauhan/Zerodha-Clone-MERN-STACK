import React from "react";

function CreateTicket({ searchQuery }) {
  const supportCategories = [
    {
      id: "account-opening",
      title: "Account Opening",
      description: "Learn about opening and managing your Zerodha account.",
      icon: "👤",
      topics: [
        "Resident individual",
        "Minor account",
        "Non Resident Indian (NRI)",
        "Company, Partnership, HUF and LLP",
        "Account opening charges",
      ],
    },

    {
      id: "your-account",
      title: "Your Zerodha Account",
      description: "Get help with your profile and account information.",
      icon: "📋",
      topics: [
        "Your Profile",
        "Account modification",
        "Nomination",
        "Client Master Report",
        "Transfer and conversion of securities",
      ],
    },

    {
      id: "kite",
      title: "Kite",
      description: "Learn about trading, orders and the Kite platform.",
      icon: "📈",
      topics: [
        "IPO",
        "Trading FAQs",
        "Charts and orders",
        "Alerts and Nudges",
        "Margin Trading Facility",
      ],
    },

    {
      id: "funds",
      title: "Funds",
      description: "Get help with deposits, withdrawals and payments.",
      icon: "💰",
      topics: [
        "Add money",
        "Withdraw money",
        "Add bank accounts",
        "Fund transfer",
        "eMandates",
      ],
    },

    {
      id: "console",
      title: "Console",
      description: "Understand your portfolio, reports and investments.",
      icon: "📊",
      topics: [
        "Portfolio",
        "Corporate actions",
        "Funds statement",
        "Reports",
        "Segments",
      ],
    },

    {
      id: "coin",
      title: "Coin",
      description: "Get assistance with mutual funds and investments.",
      icon: "🪙",
      topics: [
        "Mutual funds",
        "National Pension Scheme (NPS)",
        "Fixed Deposit",
        "Features on Coin",
        "Payments and Orders",
      ],
    },
  ];

  const filteredCategories = supportCategories
    .map((category) => {
      const query = searchQuery.trim().toLowerCase();

      if (!query) return category;

      const matchingTopics = category.topics.filter((topic) =>
        topic.toLowerCase().includes(query),
      );

      const titleMatches = category.title.toLowerCase().includes(query);

      return {
        ...category,
        topics: titleMatches ? category.topics : matchingTopics,
      };
    })
    .filter((category) => {
      return (
        !searchQuery.trim() ||
        category.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        category.topics.length > 0
      );
    });

  return (
    <section className="support-tickets" id="support-categories">
      <div className="container">
        <div className="support-section-heading">
          <h2>Browse help topics</h2>

          <p>Select a category to find answers to your questions.</p>
        </div>

        <div className="row">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => (
              <div className="col-lg-4 col-md-6 mb-4" key={category.id}>
                <div className="support-category-card">
                  <div className="category-icon">{category.icon}</div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <div className="category-topics">
                    {category.topics.map((topic, index) => (
                      <a href={`#${category.id}-${index}`} key={topic}>
                        {topic}
                        <span>→</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <div className="no-results">
                <h3>No matching topics found</h3>
                <p>Try searching with a different keyword.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default CreateTicket;
