// old way of setter getter

// defineproperety is actually getter setter 

function User(username , password){
    this._username = username
    this._password = password 

    Object.defineProperty(this,"username",{
        get: function(){
            return this._username.toUpperCase()
        },
        set: function(value){
            this._username = value
        }
    })

}

const shahg  = new User("shahg","123")

console.log(shahg.username)
