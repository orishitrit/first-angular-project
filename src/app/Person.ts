export class Person extends Object {
    name: string;
    age: number;
    email: string;
    id: string;

    constructor(name: string, age: number, email: string, id: string) {
        super();
        this.age = age;
        this.email = email;
        this.name = name;
        this.id = id;
    }

    override toString(): string {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}