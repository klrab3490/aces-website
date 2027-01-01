import { studyMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";

export const metadata = studyMetadata({
  semester: 3,
  kind: "Notes",
  code: "CST205",
  name: "Object Oriented Programming Using Java",
});
const page = () => {
  return (
    <section className="w-full flex-col">
      <h1 className="sm:text-flex head_text flex justify-center text-4xl font-bold text-foreground">
        <Link href={"/studymaterial/S3"}>
          <div className="underline">Semester 3 : Notes : Object Oriented Programming Using Java</div>
        </Link>
      </h1>
      <div className="">
        <h3 className="p-5 text-xl font-bold text-foreground">Module 1:- Introduction to Java</h3>
        <div className="ml-10">
          <div className="underline">
            Syllabus
            <br />
          </div>
          <ul className="mb-5 ml-5 list-disc">
            <li>
              Approaches to Software Design - Functional Oriented Design, Object Oriented Design, Case Study
              of Automated Fire Alarm System. Object Modeling Using
            </li>
            <li>
              Unified Modeling Language (UML) - Basic Object Oriented concepts, UML diagrams, Use case model,
              Class diagram, Interaction diagram, Activity diagram, Statechart diagram
            </li>
            <li>Introduction to Java - Java programming Environment and Runtime Environment</li>
            <li>Development Platforms - Standard, Enterprise</li>
            <li>
              Java Virtual Machine (JVM), Java compiler, Bytecode, Java applet, Java Buzzwords, Java program
              structure, Comments, Garbage Collection, Lexical Issues
            </li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
          <iframe
            src="https://drive.google.com/file/d/1jFHPyJyv7F0u9V4QEVpckPPzmMmN5HMj/preview"
            height={480}
            allow="autoplay"
            className="w-full sm:w-2/3 lg:w-1/2"
          ></iframe>
        </div>
      </div>
      <div className="">
        <h3 className="p-5 text-xl font-bold text-foreground">Module 2:- Core Java Fundamentals</h3>
        <div className="ml-10">
          <div className="underline">
            Syllabus
            <br />
          </div>
          <ul className="mb-5 ml-5 list-disc">
            <li>
              Core Java Fundamentals: Primitive Data types - Integers, Floating-Point Types, Characters,
              Boolean
            </li>
            <li>Literals, Type Conversion and Casting, Variables, Arrays, Strings, Vector class</li>
            <li>
              Operators - Arithmetic Operators, Bitwise Operators, Relational Operators, Boolean Logical
              Operators, Assignment Operator, Conditional (Ternary) Operator, Operator Precedence
            </li>
            <li>Control Statements - Selection Statements, Iteration Statements and Jump Statements</li>
            <li>
              Object-Oriented Programming in Java - Class Fundamentals, Declaring Objects, Object Reference,
              Introduction to Methods, Constructors, this Keyword, Method Overloading, Using Objects as
              Parameters, Returning Objects, Recursion, Access Control, Static Members, Final Variables, Inner
              Classes, Command Line Arguments, Variable Length Arguments
            </li>
            <li>
              Inheritance - Super Class, Sub Class, The Keyword super, protected Members, Calling Order of
              Constructors, Method Overriding, the Object class, Abstract Classes and Methods, using final
              with Inheritance
            </li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
          <iframe
            src="https://drive.google.com/file/d/1GXhuRcoDi1aKDV46GYW6QsKU0hh0NFkT/preview"
            height={480}
            allow="autoplay"
            className="w-full sm:w-2/3 lg:w-1/2"
          ></iframe>
        </div>
      </div>
      <div className="">
        <h3 className="p-5 text-xl font-bold text-foreground">Module 3:- More features of Java</h3>
        <div className="ml-10">
          <div className="underline">
            Syllabus
            <br />
          </div>
          <ul className="mb-5 ml-5 list-disc">
            <li>
              Packages and Interfaces - Defining Package, CLASSPATH, Access Protection, Importing Packages,
              Interfaces
            </li>
            <li>
              Exception Handling - Checked Exceptions, Unchecked Exceptions, try Block and catch Clause,
              Multiple catch Clauses, Nested try Statements, throw, throws and finally
            </li>
            <li>
              Input/Output - I/O Basics, Reading Console Input, Writing Console Output, PrintWriter Class,
              Object Streams and Serialization, Working with Files
            </li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
          <iframe
            src="https://drive.google.com/file/d/1adsmDB2MqrEt3OkkwQn_WkpZ-l8Wdqms/preview"
            height={480}
            allow="autoplay"
            className="w-full sm:w-2/3 lg:w-1/2"
          ></iframe>
        </div>
      </div>
      <div className="">
        <h3 className="p-5 text-xl font-bold text-foreground">Module 4:- Advanced features of Java</h3>
        <div className="ml-10">
          <div className="underline">
            Syllabus
            <br />
          </div>
          <ul className="mb-5 ml-5 list-disc">
            <li>
              Java Library - String Handling - String Constructors, String Length, Special String Operations
            </li>
            <li>
              Special String Operations - Character Extraction, String Comparison, Searching Strings,
              Modifying Strings, using valueOf(), Comparison of StringBuffer and String
            </li>
            <li>Collections framework - Collections overview, Collections Interfaces, List Interface</li>
            <li>Collections Class - ArrayList class</li>
            <li>Accessing a Collection via an Iterator</li>
            <li>
              Event handling - Event Handling Mechanisms, Delegation Event Model, Event Classes, Sources of
              Events, Event Listener Interfaces, Using the Delegation Model
            </li>
            <li>
              Multithreaded Programming - The Java Thread Model, The Main Thread, Creating Thread, Creating
              Multiple Threads, Synchronization, Suspending, Resuming and Stopping Threads
            </li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
          <iframe
            src="https://drive.google.com/file/d/1FyuMHVKoTXGWuKBp4yk5NwWihxwLGm1_/preview"
            height={480}
            allow="autoplay"
            className="w-full sm:w-2/3 lg:w-1/2"
          ></iframe>
        </div>
      </div>
      <div className="">
        <h3 className="p-5 text-xl font-bold text-foreground">
          Module 5:- Graphical User Interface and Database support of Java
        </h3>
        <div className="ml-10">
          <div className="underline">
            Syllabus
            <br />
          </div>
          <ul className="mb-5 ml-5 list-disc">
            <li>
              Swings Fundamentals - Swing Key Features, Model View Controller (MVC), Swing Controls,
              Components and Containers, Swing Packages, Event Handling in Swings, Swing Layout Managers,
              Exploring Swings
            </li>
            <li>Exploring Swings - JFrame, JLabel, The Swing Buttons, JTextField</li>
            <li>Java DataBase Connectivity (JDBC) - JDBC overview, Creating and Executing Queries</li>
            <li>Creating and Executing Queries - create a table, delete, insert, select</li>
          </ul>
        </div>
        <div className="flex items-center justify-center">
          <iframe
            src="https://drive.google.com/file/d/10tIsO0zq1yjNL9KxkWOuHPqPK80Coua3/preview"
            height={480}
            allow="autoplay"
            className="w-full sm:w-2/3 lg:w-1/2"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default page;
