import { getValueByKey, setValueByKey } from "./lib/valkey"

interface Profile {
  name: string
  bio: string
  avatar: string
}

interface User {
  email: string
  password: string
  profile: Profile
}

const user: User = {
  email: "test@example.com",
  password: "secret",
  profile: {
    name: "John Doe",
    bio: "",
    avatar: "pic.jpg",
  },
}

const nameValue = getValueByKey(user, "profile.name")
const emailValue = getValueByKey(user, "email")

console.log(nameValue)
console.log(emailValue)

setValueByKey(user, "profile.name", "New bio")
setValueByKey(user, "email", "new@example.com")
setValueByKey(user, "profile.avatar", "new-avatar.jpg")
