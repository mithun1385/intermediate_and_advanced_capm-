const cds = require("@sap/cds");

module.exports = async (srv) => {
  const ExternalService = await cds.connect.to("DemoService");

  srv.on("getName", () => {
    return "john";
  });

  // ✅ SAME EVENT NAME (case-sensitive)
  ExternalService.on("demoEvent", (msg) => {
    console.log(
      "2nd listener received (AnotherService):",
      msg
    );
  });
};
