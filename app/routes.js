const govukPrototypeKit = require("govuk-prototype-kit");
const router = govukPrototypeKit.requests.setupRouter();

// Handle destination form
router.post("/destination", function (req, res) {
  const destination = req.body.destination;

  if (!destination) {
    // Validation failed: re-render page with errors
    res.render("destination", {
      error: true,
      errorMessage: "Select a destination",
      // Pass back entered data so nothing gets lost
      data: req.session.data,
    });
  } else {
    // Save selection to session and continue
    req.session.data["destination"] = destination;
    res.redirect("/personal-details");
  }
});

// Handling Get request for destination
router.get('/destination', function (req, res) {
  res.render('destination', {
    data: req.session.data,
    error: false
  })
});

// Handle personal details form submission
router.post('/personal-details', function (req, res) {
  const { fullName, addressLine1, addressLine2, addressTown, addressCounty, addressPostcode } = req.body
  let errors = {}

  // Required fields
  if (!fullName || fullName.trim() === '') {
    errors.fullName = 'Enter your full name'
  }

  if (!addressLine1 || addressLine1.trim() === '') {
    errors.addressLine1 = 'Enter the first line of your address'
  }

  if (!addressTown || addressTown.trim() === '') {
    errors.addressTown = 'Enter your town or city'
  }

  if (!addressPostcode || addressPostcode.trim() === '') {
    errors.addressPostcode = 'Enter your postcode'
  }

  if (Object.keys(errors).length > 0) {
    // Re-render with errors
    res.render('personal-details', {
      errors: errors,
      data: req.session.data
    })
  } else {
    // Save all values (including optional ones) to session
    req.session.data['fullName'] = fullName
    req.session.data['addressLine1'] = addressLine1
    req.session.data['addressLine2'] = addressLine2
    req.session.data['addressTown'] = addressTown
    req.session.data['addressCounty'] = addressCounty
    req.session.data['addressPostcode'] = addressPostcode

    res.redirect('/check-answers-page')
  }
})


// Render check your answers page
router.get("/check-answers-page", function (req, res) {
  res.render("check-answers-page", {
    destination: req.session.data["destination"],
    fullName: req.session.data["fullName"],
    addressLine1: req.session.data["addressLine1"],
    addressLine2: req.session.data["addressLine2"],
    addressTown: req.session.data["addressTown"],
    addressCounty: req.session.data["addressCounty"],
    addressPostcode: req.session.data["addressPostcode"],
  });
});

router.get("/personal-details", function (req, res) {
  res.render("personal-details", {
    destination: req.session.data["destination"],
    fullName: req.session.data["fullName"],
    addressLine1: req.session.data["addressLine1"],
    addressLine2: req.session.data["addressLine2"],
    addressTown: req.session.data["addressTown"],
    addressCounty: req.session.data["addressCounty"],
    addressPostcode: req.session.data["addressPostcode"],
  });

  // Direct to confirmation page
  router.post("/check-answers-page", function (req, res) {
    res.redirect("/confirmation-page");
  });
});

module.exports = router;
