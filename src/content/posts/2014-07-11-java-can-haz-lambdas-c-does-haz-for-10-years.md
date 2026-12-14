---
title: Java can haz Lambdas (C# does haz for 10 years)
date: '2014-07-11'
summary: >-
  Java 8 finally gets lambda expressions. A C# developer's look at streams,
  LINQ, and default methods on interfaces.
tags:
  - csharp
  - java
---

Did you hear? Java 8 now has Lambda expressions!

My first reaction was this:

<blockquote class="tweet"><p>83% of Java developers are excited about lambda expressions in Java 8. The remaining 17% are out buying their first color TV.</p>&mdash; Max Horstmann (@Max_Horstmann) <a href="https://twitter.com/Max_Horstmann/status/441232570940792832">March 5, 2014</a></blockquote>

<!-- more -->

Lambda expressions are a compact way to represent functions inline as expressions. If you're a C# developer like me, you've already been using them for years. For example, with [LINQ to Objects](http://msdn.microsoft.com/en-us/library/bb397919.aspx):

```csharp
var numbers = new List<int>() {1, 5, 10, 12, 13, 17, 20, 22};
var evenNumbers = numbers.Where(m => m%2 == 0);
```

The **.Where** filter function isn't defined by [List&lt;T&gt;](http://msdn.microsoft.com/en-us/library/6sh2ey19\(v=vs.110\).aspx) itself by the way, it's an [extension method](http://msdn.microsoft.com/en-us/library/bb383977.aspx) defined by System.Linq.Enumerable. Look at its [source code](http://referencesource.microsoft.com/#System.Core/System/Linq/Enumerable.cs) (yay, great move Microsoft!) and you'll see that its implementation contains no magic: it's simply iterating over the entire collection, returning elements for which the predicate is true ([here](http://referencesource.microsoft.com/#System.Core/System/Linq/Enumerable.cs#140)).

Here's the same code snippet in Java 8:

```java
List<Integer> numbers = Arrays.asList(1, 5, 10, 12, 13, 17, 20, 22);
Stream<Integer> evenNumbers = numbers.stream().filter(m -> m%2 == 0);
```

You'll notice a few small differences: Java still doesn't have implicit typing and won't allow you using the **var** keyword. So *you* will have to figure out the return type of an expression, the compiler won't do it for you. Also, you'll notice **stream()** - you can now [filter](http://docs.oracle.com/javase/8/docs/api/java/util/stream/Stream.html#filter-java.util.function.Predicate-), [map](http://docs.oracle.com/javase/8/docs/api/java/util/stream/Stream.html#map-java.util.function.Function-), [sort](http://docs.oracle.com/javase/8/docs/api/java/util/stream/Stream.html#sorted--), basically do all the good stuff C# developers already know from LINQ to Objects. Not all of the operators are defined on the various collection classes directly though, but on [Stream](http://docs.oracle.com/javase/8/docs/api/java/util/stream/Stream.html).

*Some* operators have been added directly to the collection classes though. For example, **sort** (which makes sense, you wouldn't wanna "sort" a stream):

```java
numbers.sort((x, y) -> Integer.compare(x, y));
```

So, did **.sort** get added to the existing List&lt;T&gt;? Or did Java 8 also introduce extension methods like in .NET did, like, 10 years ago?

It's actually neither. Specifically to support Lamdas, Java 8 also introduces [*default methods*](http://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html), also known as *defender methods* or (confusingly, at least for .NET programmers) *virtual extension methods*. In a nutshell, default methods allow for providing a default method implementation **on an interface** (!). Yes, you read this right. An interface which contains implementation. While this sounds akward, it's sort of an elegant way to add functionality to existing interfaces like List without breaking everyone's existing code.

By the way, Eclipse annotates default methods for you:

![default](/images/default.png)

Anyways. Welcome to 2014, dear Java developers! And fingers crossed, Android developers, this is about to make your life a lot easier as well in the near future.

Discuss on [Hacker News](https://news.ycombinator.com/item?id=8024245).
