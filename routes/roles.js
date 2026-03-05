var express = require('express');
var router = express.Router();

let { dataRole, dataUser } = require('../utils/data')
let { GenID } = require('../utils/idHandler')

/* GET all roles */
router.get('/', function (req, res) {

  res.send(dataRole);

});

router.get('/:id/users', function (req, res) {

  let id = req.params.id;

  let role = dataRole.filter(function (e) {
    return e.id == id;
  })

  if (role.length) {

    let users = dataUser.filter(function (e) {
      return e.role.id == id;
    })

    res.send(users)

  } else {

    res.status(404).send({
      message: "ROLE NOT FOUND"
    })

  }

});

/* GET role by id */
router.get('/:id', function (req, res) {

  let id = req.params.id;

  let result = dataRole.filter(
    function (e) {
      return e.id == id;
    }
  )

  if (result.length) {

    res.send(result[0])

  } else {

    res.status(404).send({
      message: "ROLE NOT FOUND"
    })

  }

});


/* GET users in role */
router.get('/:id/users', function (req, res) {

  let id = req.params.id;

  let role = dataRole.filter(
    function (e) {
      return e.id == id;
    }
  )

  if (role.length) {

    let users = dataUser.filter(
      function (e) {
        return e.role.id == id;
      }
    )

    res.send(users)

  } else {

    res.status(404).send({
      message: "ROLE NOT FOUND"
    })

  }

});


/* CREATE ROLE */
router.post('/', function (req, res) {

  let newRole = {
    id: GenID(dataRole),
    name: req.body.name,
    description: req.body.description,
    creationAt: new Date(Date.now()),
    updatedAt: new Date(Date.now())
  }

  dataRole.push(newRole)

  res.send(newRole)

});


/* UPDATE ROLE */
router.put('/:id', function (req, res) {

  let id = req.params.id;

  let result = dataRole.filter(
    function (e) {
      return e.id == id;
    }
  )

  if (result.length) {

    result = result[0]

    let keys = Object.keys(req.body)

    for (const key of keys) {

      if (result[key]) {
        result[key] = req.body[key]
      }

    }

    result.updatedAt = new Date(Date.now())

    res.send(result)

  } else {

    res.status(404).send({
      message: "ROLE NOT FOUND"
    })

  }

});


/* DELETE ROLE */
router.delete('/:id', function (req, res) {

  let id = req.params.id;

  let index = dataRole.findIndex(
    function (e) {
      return e.id == id;
    }
  )

  if (index != -1) {

    let deletedRole = dataRole.splice(index, 1)

    res.send(deletedRole)

  } else {

    res.status(404).send({
      message: "ROLE NOT FOUND"
    })

  }

});

module.exports = router;
