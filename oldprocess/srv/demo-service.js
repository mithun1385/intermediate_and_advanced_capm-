const cds = require("@sap/cds");

module.exports = async (srv) => {
  const { Employees } = srv.entities;

  srv.on("READ", Employees, async (req, next) => {
    await srv.emit("demoEvent", { foo: 11, bar: "12" });
    return next();
  });

  srv.on("demoEvent", msg => {
    console.log("1st listener received:", msg);
  });

  srv.on("someEvent", msg => console.log("1st listener received", msg));
  srv.on("someEvent", msg => console.log("2nd listener received", msg));

cds.spawn({ every: 8000 }, async () => {
  console.log("Running every 8 seconds...");
  await srv.emit("someEvent", { foo: 11, bar: "12" });
});

};










































// const cds = require("@sap/cds");
// const { SELECT, INSERT, UPDATE } = require("@sap/cds/lib/ql/cds-ql");
// const { privileged } = require("@sap/cds/lib/req/user");
// const { uuid } = require("@sap/cds/lib/utils/cds-utils");
// const req = require("express/lib/request");

// module.exports = async (srv) => {
//   const { Employees, Departments } = srv.entities;

//   srv.before("*", async (req) => {

//     // let results = {};

//     // if (req.user.hasOwnProperty("locale")) {
//     //   results.locale = req.user.locale;
//     // }

//     // results.scopes = {};
//     // results.scopes.identified = req.user.is('identified-user')
//     // results.scopes.authenticated = req.user.is("authenticated-user")
//     // results.scopes.Admin = req.user.is("Admin");
//     // results.tenant = req.user.tenant;

//     // console.log("User details: ", results);

//     srv.on("READ", Employees, async (req, next) => {
//       await srv.emit("demoEvent", { foo: 11, bar: "12" });
//       await next();
//       // return await SELECT.from(Employees)
//     });

//     // srv.on("READ", Departments, async (req, next) => {
//     //   // await next()
//     //   return await SELECT.from(Departments)
//     // });

//     // srv.on("CREATE", Employees, async (req, next) => {
//     //   await next();
//     // });

//     // srv.on("CREATE", Departments, async (req, next) => {
//     //   // await next();

//     //   let { name } = req.data;
//     //   let { ID } = uuid();
//     //   let entry = { ID, name };
//     //   await INSERT.into(Departments).entries(entry);

//     //   return entry;
//     // });

//     // return await SELECT.from(Departments, (department) => {
//     //   department.name,
//     //     department.employees((employee) => {
//     //       employee.name;
//     //     });
//     // });



//     srv.on("READ", Employees, async (req, next) => {
//       await srv.emit("demoEvent", { foo: 11, bar: "12" });
//       await next()
//     })

//     srv.on("someEvent", (msg) => console.log("1st listener received", msg));
//     srv.on("someEvent", (msg) => console.log("2nd listener received", msg));

//     srv.on("demoEvent", (msg) => {
//       console.log("1st listener received:", msg);
//     })

//     cds.spawn({ user: privileged, every: 8000 }, async () => {
//       console.log("Running every 2 seconds...");
//       await srv.emit("someEvent", { foo: 11, bar: "12" })
//     });

//   })
// }
