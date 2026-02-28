import { Field, InputType } from "type-graphql"

@InputType()
export class RegisterInput{
    @Field(() => String)
    name!: string

    email!: string

    password!: string
}