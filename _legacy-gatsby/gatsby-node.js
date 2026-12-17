exports.createPages = ({ actions }) => {
  const { createRedirect } = actions;

  createRedirect({
    fromPath: "/kontakt",
    toPath: "/#kontakt",
    isPermanent: true,
    redirectInBrowser: true,
  });

  createRedirect({
    fromPath: "/kontakt/",
    toPath: "/#kontakt",
    isPermanent: true,
    redirectInBrowser: true,
  });
};
