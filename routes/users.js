var express = require('express');
var router = express.Router();

let { dataUser, dataRole } = require('../utils/data')

/* GET all users */
router.get('/', function (req, res) {
  res.send(dataUser);
});


/* GET user by username */
router.get('/:username', function (req, res) {

  let username = req.params.username;

  let result = dataUser.filter(
    function (e) {
      return e.username == username;
    }
  )

  if (result.length) {
    res.send(result[0])
  } else {
    res.status(404).send({
      message: "USER NOT FOUND"
    })
  }

});


/* CREATE USER */
router.post('/', function (req, res) {

  let roleId = req.body.roleId;

  let role = dataRole.find(
    function (e) {
      return e.id == roleId;
    }
  )

  if (!role) {
    return res.status(404).send({
      message: "ROLE NOT FOUND"
    })
  }

  let newUser = {
    username: req.body.username,
    password: req.body.password,
    email: req.body.email,
    fullName: req.body.fullName,
    avatarUrl: req.body.avatarUrl,
    status: true,
    loginCount: 0,
    role: role,
    creationAt: new Date(Date.now()),
    updatedAt: new Date(Date.now())
  }

  dataUser.push(newUser)

  res.send(newUser)

});


/* UPDATE USER */
router.put('/:username', function (req, res) {

  let username = req.params.username;

  let result = dataUser.filter(
    function (e) {
      return e.username == username;
    }
  )

  if (result.length) {

    result = result[0]

    let keys = Object.keys(req.body)

    for (const key of keys) {

      if (key == "roleId") {

        let role = dataRole.find(
          function (r) {
            return r.id == req.body.roleId;
          }
        )

        if (role) {
          result.role = role
        }

      }
      else {

        if (result[key]) {
          result[key] = req.body[key]
        }

      }

    }

    result.updatedAt = new Date(Date.now())

    res.send(result)

  }
  else {

    res.status(404).send({
      message: "USER NOT FOUND"
    })

  }

});


/* DELETE USER */
router.delete('/:username', function (req, res) {

  let username = req.params.username;

  let index = dataUser.findIndex(
    function (e) {
      return e.username == username;
    }
  )

  if (index != -1) {

    let deletedUser = dataUser.splice(index, 1)

    res.send(deletedUser)

  }
  else {

    res.status(404).send({
      message: "USER NOT FOUND"
    })

  }

});

module.exports = router;