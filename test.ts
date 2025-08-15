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
  school: School
}

interface School {
  name: string
  id: string
  graduationYear: number
}

const user: User = {
  email: "test@example.com",
  password: "secret",
  profile: {
    name: "John Doe",
    bio: "",
    avatar: "pic.jpg",
  },
  school: {
    name: "Universitas Indonesia",
    id: "UI",
    graduationYear: 2015,
  },
}

setValueByKey(user, "school.graduationYear", 2020)

const nameValue = getValueByKey(user, "profile.name")
const emailValue = getValueByKey(user, "profile")
const schoolValue = getValueByKey(user, "school")

console.log(nameValue)
console.log(emailValue)
console.log(schoolValue)

setValueByKey(user, "profile.name", "New bio")
setValueByKey(user, "email", "new@example.com")
setValueByKey(user, "profile.avatar", "new-avatar.jpg")
setValueByKey(user, "school.name", "New school")
setValueByKey(user, "school.id", "New id")
