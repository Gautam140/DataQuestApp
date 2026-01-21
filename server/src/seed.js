const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Comprehensive Databricks Learning Roadmap - 10 Stages with Quizzes

async function seedAllQuizzes() {
  try {
    const quizzes = [
      // STAGE 1: Databricks Fundamentals
      {
        title: "Databricks Fundamentals",
        description: "Master the basics of Databricks platform",
        difficulty: "Easy",
        category: "Databricks",
        stage: 1,
        requiredXP: 0,
        questions: [
          {
            question: "What is Databricks primarily used for?",
            options: ["Web development", "Unified analytics and data engineering", "Mobile app development", "Game development"],
            correctAnswer: 1,
            explanation: "Databricks is a unified analytics platform built on Apache Spark, designed for big data processing and machine learning.",
            order: 1
          },
          {
            question: "Which company created Apache Spark?",
            options: ["Google", "Microsoft", "UC Berkeley AMPLab", "Amazon"],
            correctAnswer: 2,
            explanation: "Apache Spark was created at UC Berkeley's AMPLab in 2009. The creators later founded Databricks.",
            order: 2
          },
          {
            question: "What is a Databricks workspace?",
            options: ["A physical office", "A collaborative environment for data teams", "A storage location", "A type of database"],
            correctAnswer: 1,
            explanation: "A Databricks workspace is a collaborative environment where data teams can work together on notebooks, clusters, and jobs.",
            order: 3
          },
          {
            question: "What is a Databricks cluster?",
            options: ["A group of databases", "A set of computation resources", "A collection of notebooks", "A type of data warehouse"],
            correctAnswer: 1,
            explanation: "A Databricks cluster is a set of computation resources and configurations on which you run data engineering, data science, and analytics workloads.",
            order: 4
          },
          {
            question: "Which programming languages are supported in Databricks?",
            options: ["Only Python", "Only Scala", "Python, Scala, SQL, R, and Java", "Only SQL"],
            correctAnswer: 2,
            explanation: "Databricks supports multiple languages including Python, Scala, SQL, R, and Java for maximum flexibility.",
            order: 5
          },
          {
            question: "What is a Databricks notebook?",
            options: ["A physical notepad", "An interactive document for code and visualizations", "A type of database", "A storage container"],
            correctAnswer: 1,
            explanation: "A Databricks notebook is an interactive document that combines code, visualizations, and narrative text.",
            order: 6
          },
          {
            question: "What does DBFS stand for?",
            options: ["Database File System", "Databricks File System", "Distributed Block File System", "Data Backup File System"],
            correctAnswer: 1,
            explanation: "DBFS stands for Databricks File System, a distributed file system mounted into a Databricks workspace.",
            order: 7
          },
          {
            question: "What is the primary benefit of using Databricks?",
            options: ["Lower costs only", "Unified platform for data and AI", "Faster internet", "Better graphics"],
            correctAnswer: 1,
            explanation: "Databricks provides a unified platform that combines data engineering, data science, and business analytics.",
            order: 8
          },
          {
            question: "What is Databricks Runtime?",
            options: ["A clock", "The set of core components that run on clusters", "A type of database", "A programming language"],
            correctAnswer: 1,
            explanation: "Databricks Runtime is the set of core components that run on Databricks clusters, including Apache Spark.",
            order: 9
          },
          {
            question: "Can Databricks run on multiple cloud providers?",
            options: ["No, only AWS", "No, only Azure", "Yes, AWS, Azure, and GCP", "No, only on-premises"],
            correctAnswer: 2,
            explanation: "Databricks is a multi-cloud platform available on AWS, Azure, and Google Cloud Platform.",
            order: 10
          }
        ]
      },

      // STAGE 2: Apache Spark Basics
      {
        title: "Apache Spark Essentials",
        description: "Learn the fundamentals of Apache Spark",
        difficulty: "Easy",
        category: "Apache Spark",
        stage: 2,
        requiredXP: 100,
        questions: [
          {
            question: "What does RDD stand for in Spark?",
            options: ["Rapid Data Deployment", "Resilient Distributed Dataset", "Real-time Data Distribution", "Remote Database Driver"],
            correctAnswer: 1,
            explanation: "RDD stands for Resilient Distributed Dataset, the fundamental data structure of Apache Spark.",
            order: 1
          },
          {
            question: "What is a DataFrame in Spark?",
            options: ["A picture frame", "A distributed collection of data organized into named columns", "A type of RDD", "A database table"],
            correctAnswer: 1,
            explanation: "A DataFrame is a distributed collection of data organized into named columns, similar to a table in a relational database.",
            order: 2
          },
          {
            question: "What is lazy evaluation in Spark?",
            options: ["Slow processing", "Transformations are not executed until an action is called", "A type of error", "A programming language"],
            correctAnswer: 1,
            explanation: "Lazy evaluation means Spark doesn't execute transformations immediately; it waits until an action is called to optimize the execution plan.",
            order: 3
          },
          {
            question: "Which of these is a Spark action?",
            options: ["map()", "filter()", "collect()", "select()"],
            correctAnswer: 2,
            explanation: "collect() is an action that returns all elements of the dataset to the driver. map(), filter(), and select() are transformations.",
            order: 4
          },
          {
            question: "What is the difference between transformation and action?",
            options: ["No difference", "Transformations are lazy, actions trigger execution", "Actions are lazy, transformations trigger execution", "Both are the same"],
            correctAnswer: 1,
            explanation: "Transformations are lazy operations that define a new dataset, while actions trigger the execution of transformations.",
            order: 5
          },
          {
            question: "What is PySpark?",
            options: ["A Python library", "Python API for Apache Spark", "A type of Spark cluster", "A database"],
            correctAnswer: 1,
            explanation: "PySpark is the Python API for Apache Spark, allowing Python programmers to use Spark's capabilities.",
            order: 6
          },
          {
            question: "What is a SparkSession?",
            options: ["A meeting", "The entry point to programming Spark with DataFrame API", "A type of cluster", "A database connection"],
            correctAnswer: 1,
            explanation: "SparkSession is the entry point to programming Spark with the DataFrame and Dataset APIs.",
            order: 7
          },
          {
            question: "What does the show() method do?",
            options: ["Displays a presentation", "Displays the content of a DataFrame", "Shows the cluster status", "Shows the code"],
            correctAnswer: 1,
            explanation: "The show() method displays the content of a DataFrame in a tabular format.",
            order: 8
          },
          {
            question: "What is a partition in Spark?",
            options: ["A wall divider", "A logical division of data for parallel processing", "A type of cluster", "A database table"],
            correctAnswer: 1,
            explanation: "A partition is a logical division of a large distributed dataset that enables parallel processing.",
            order: 9
          },
          {
            question: "What is the purpose of cache() in Spark?",
            options: ["To delete data", "To store intermediate results in memory for faster access", "To save to disk", "To print data"],
            correctAnswer: 1,
            explanation: "cache() stores intermediate results in memory, making subsequent operations on the same data much faster.",
            order: 10
          }
        ]
      },

      // STAGE 3: Delta Lake
      {
        title: "Delta Lake Mastery",
        description: "Understand Delta Lake and its features",
        difficulty: "Medium",
        category: "Delta Lake",
        stage: 3,
        requiredXP: 200,
        questions: [
          {
            question: "What is Delta Lake?",
            options: ["A physical lake", "An open-source storage layer that brings ACID transactions to data lakes", "A cloud storage service", "A visualization tool"],
            correctAnswer: 1,
            explanation: "Delta Lake is an open-source storage layer that provides ACID transactions, scalable metadata handling, and unified streaming and batch data processing.",
            order: 1
          },
          {
            question: "What does ACID stand for?",
            options: ["Atomic, Consistent, Isolated, Durable", "Advanced, Complete, Integrated, Distributed", "Automatic, Controlled, Independent, Direct", "All, Complete, Integrated, Data"],
            correctAnswer: 0,
            explanation: "ACID stands for Atomicity, Consistency, Isolation, and Durability - properties that guarantee database transactions are processed reliably.",
            order: 2
          },
          {
            question: "What file format does Delta Lake use?",
            options: ["CSV", "JSON", "Parquet", "XML"],
            correctAnswer: 2,
            explanation: "Delta Lake uses Parquet format for efficient columnar storage with additional transaction log capabilities.",
            order: 3
          },
          {
            question: "What is time travel in Delta Lake?",
            options: ["Science fiction", "Ability to query previous versions of data", "A scheduling feature", "A type of backup"],
            correctAnswer: 1,
            explanation: "Time travel allows you to query previous versions of your Delta Lake table, enabling data auditing and rollback.",
            order: 4
          },
          {
            question: "What command is used to optimize a Delta table?",
            options: ["COMPRESS", "OPTIMIZE", "COMPACT", "MERGE"],
            correctAnswer: 1,
            explanation: "The OPTIMIZE command compacts small files into larger ones, improving query performance.",
            order: 5
          },
          {
            question: "What is Z-Ordering in Delta Lake?",
            options: ["Alphabetical sorting", "A technique to colocate related information in the same files", "A type of compression", "A backup method"],
            correctAnswer: 1,
            explanation: "Z-Ordering is a technique that colocates related information in the same set of files, improving query performance.",
            order: 6
          },
          {
            question: "What is the transaction log in Delta Lake?",
            options: ["A diary", "An ordered record of every transaction performed on a table", "A type of backup", "A query log"],
            correctAnswer: 1,
            explanation: "The transaction log is an ordered record of every transaction performed on a Delta table, enabling ACID properties.",
            order: 7
          },
          {
            question: "Can Delta Lake handle streaming and batch data?",
            options: ["Only streaming", "Only batch", "Both streaming and batch", "Neither"],
            correctAnswer: 2,
            explanation: "Delta Lake provides unified streaming and batch data processing capabilities.",
            order: 8
          },
          {
            question: "What is schema evolution in Delta Lake?",
            options: ["Darwin's theory", "Ability to change table schema over time", "A type of optimization", "A backup feature"],
            correctAnswer: 1,
            explanation: "Schema evolution allows you to easily change a table's current schema to accommodate data that is changing over time.",
            order: 9
          },
          {
            question: "What does VACUUM do in Delta Lake?",
            options: ["Cleans the office", "Removes old data files no longer referenced", "Optimizes queries", "Creates backups"],
            correctAnswer: 1,
            explanation: "VACUUM removes old data files that are no longer referenced by the Delta table, freeing up storage space.",
            order: 10
          }
        ]
      },

      // STAGE 4: Advanced PySpark
      {
        title: "Advanced PySpark Techniques",
        description: "Master advanced PySpark operations",
        difficulty: "Medium",
        category: "PySpark",
        stage: 4,
        requiredXP: 300,
        questions: [
          {
            question: "What is a UDF in PySpark?",
            options: ["Unified Data Format", "User Defined Function", "Universal Database Function", "Unique Data Field"],
            correctAnswer: 1,
            explanation: "UDF stands for User Defined Function, allowing you to define custom functions to process data.",
            order: 1
          },
          {
            question: "What is the purpose of broadcast variables?",
            options: ["To send emails", "To efficiently share large read-only data across all nodes", "To print data", "To create backups"],
            correctAnswer: 1,
            explanation: "Broadcast variables allow you to efficiently share large, read-only data across all nodes in a cluster.",
            order: 2
          },
          {
            question: "What is window function in PySpark?",
            options: ["Opening windows", "Operations performed on a group of rows", "A type of filter", "A visualization tool"],
            correctAnswer: 1,
            explanation: "Window functions perform calculations across a set of rows that are related to the current row.",
            order: 3
          },
          {
            question: "What does explode() function do?",
            options: ["Causes errors", "Creates a new row for each element in an array", "Deletes data", "Compresses data"],
            correctAnswer: 1,
            explanation: "explode() creates a new row for each element in the given array or map column.",
            order: 4
          },
          {
            question: "What is the difference between map() and flatMap()?",
            options: ["No difference", "flatMap() can return multiple elements per input", "map() is faster", "flatMap() is deprecated"],
            correctAnswer: 1,
            explanation: "flatMap() can return zero or more elements for each input element, while map() returns exactly one element.",
            order: 5
          },
          {
            question: "What is a catalyst optimizer?",
            options: ["A chemical", "Spark's query optimization engine", "A type of cluster", "A database"],
            correctAnswer: 1,
            explanation: "Catalyst is Spark's query optimization engine that optimizes DataFrame and SQL queries.",
            order: 6
          },
          {
            question: "What is the purpose of coalesce()?",
            options: ["To merge companies", "To reduce the number of partitions", "To increase partitions", "To delete data"],
            correctAnswer: 1,
            explanation: "coalesce() reduces the number of partitions in a DataFrame, useful for optimizing performance.",
            order: 7
          },
          {
            question: "What is the difference between coalesce() and repartition()?",
            options: ["No difference", "coalesce() avoids full shuffle, repartition() does full shuffle", "repartition() is faster", "coalesce() is deprecated"],
            correctAnswer: 1,
            explanation: "coalesce() minimizes data movement by avoiding a full shuffle, while repartition() performs a full shuffle.",
            order: 8
          },
          {
            question: "What is accumulator in Spark?",
            options: ["A battery", "A variable that can only be added to", "A type of cluster", "A database"],
            correctAnswer: 1,
            explanation: "Accumulators are variables that can only be added to through an associative operation, useful for counters and sums.",
            order: 9
          },
          {
            question: "What is the purpose of persist()?",
            options: ["To be stubborn", "To store DataFrame in memory and/or disk", "To delete data", "To print data"],
            correctAnswer: 1,
            explanation: "persist() allows you to store a DataFrame in memory and/or disk with different storage levels.",
            order: 10
          }
        ]
      },

      // STAGE 5: MLflow & Machine Learning
      {
        title: "MLflow & ML Lifecycle",
        description: "Learn machine learning lifecycle management",
        difficulty: "Medium",
        category: "MLflow",
        stage: 5,
        requiredXP: 400,
        questions: [
          {
            question: "What is MLflow?",
            options: ["A water flow system", "An open-source platform for ML lifecycle management", "A type of database", "A programming language"],
            correctAnswer: 1,
            explanation: "MLflow is an open-source platform for managing the end-to-end machine learning lifecycle.",
            order: 1
          },
          {
            question: "What are the main components of MLflow?",
            options: ["Only Tracking", "Only Models", "Tracking, Projects, Models, and Registry", "Only Registry"],
            correctAnswer: 2,
            explanation: "MLflow consists of four main components: Tracking, Projects, Models, and Model Registry.",
            order: 2
          },
          {
            question: "What is MLflow Tracking used for?",
            options: ["GPS tracking", "Recording and querying experiments", "Tracking packages", "Tracking users"],
            correctAnswer: 1,
            explanation: "MLflow Tracking is used for recording and querying experiments, including parameters, metrics, and artifacts.",
            order: 3
          },
          {
            question: "What is an MLflow experiment?",
            options: ["A science project", "A collection of runs for a specific task", "A type of model", "A database"],
            correctAnswer: 1,
            explanation: "An MLflow experiment is a collection of runs for a specific machine learning task.",
            order: 4
          },
          {
            question: "What is MLflow Model Registry?",
            options: ["A government office", "A centralized model store for managing ML models", "A type of database", "A tracking system"],
            correctAnswer: 1,
            explanation: "MLflow Model Registry is a centralized model store for managing the full lifecycle of ML models.",
            order: 5
          },
          {
            question: "What is a run in MLflow?",
            options: ["Exercise", "A single execution of model training code", "A type of experiment", "A database query"],
            correctAnswer: 1,
            explanation: "A run is a single execution of model training code, including parameters, metrics, and artifacts.",
            order: 6
          },
          {
            question: "What can you log in MLflow?",
            options: ["Only parameters", "Only metrics", "Parameters, metrics, artifacts, and models", "Only models"],
            correctAnswer: 2,
            explanation: "MLflow allows you to log parameters, metrics, artifacts, models, and more for each run.",
            order: 7
          },
          {
            question: "What is model versioning in MLflow?",
            options: ["Numbering models", "Tracking different versions of a model over time", "A type of backup", "A deployment method"],
            correctAnswer: 1,
            explanation: "Model versioning allows you to track and manage different versions of a model throughout its lifecycle.",
            order: 8
          },
          {
            question: "What is the purpose of MLflow Projects?",
            options: ["Project management", "Packaging code in a reusable format", "Creating presentations", "Database management"],
            correctAnswer: 1,
            explanation: "MLflow Projects provide a standard format for packaging data science code in a reusable and reproducible way.",
            order: 9
          },
          {
            question: "Can MLflow work with any ML library?",
            options: ["Only TensorFlow", "Only scikit-learn", "Yes, it's library-agnostic", "Only PyTorch"],
            correctAnswer: 2,
            explanation: "MLflow is library-agnostic and works with any machine learning library, framework, or deployment tool.",
            order: 10
          }
        ]
      }
    ];

    console.log('Starting to seed quizzes...');
    
    for (const quizData of quizzes) {
      const { questions, ...quizInfo } = quizData;
      
      await prisma.quiz.create({
        data: {
          ...quizInfo,
          questions: {
            create: questions.map(q => ({
              ...q,
              options: JSON.stringify(q.options)
            }))
          }
        }
      });
      
      console.log(`✅ Created: ${quizInfo.title}`);
    }

    console.log(`\n🎉 Successfully seeded ${quizzes.length} quizzes with 10 questions each!`);
    return { success: true, count: quizzes.length };
  } catch (error) {
    console.error('Error seeding quizzes:', error);
    throw error;
  }
}

// More code challenges
async function seedAllCodeChallenges() {
  try {
    const challenges = [
      // Easy Challenges
      {
        title: "Create a Simple DataFrame",
        description: `Create a PySpark DataFrame with the following data:

Columns: name, age, city
Data:
- Alice, 25, New York
- Bob, 30, San Francisco
- Charlie, 35, Seattle

Use the createDataFrame method and show the result.`,
        difficulty: "Easy",
        starterCode: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("DataFrameBasics").getOrCreate()

# Your code here
data = [
    # Add your data
]

df = # Complete this
df.show()`,
        expectedOutput: `+-------+---+-------------+
|   name|age|         city|
+-------+---+-------------+
|  Alice| 25|     New York|
|    Bob| 30|San Francisco|
|Charlie| 35|      Seattle|
+-------+---+-------------+`,
        testCases: JSON.stringify(["createDataFrame", "show()", "Alice", "Bob", "Charlie"]),
        hints: "Use spark.createDataFrame() with a list of tuples and column names.",
        xpReward: 15
      },
      {
        title: "Select Specific Columns",
        description: `Given a DataFrame with columns: id, name, age, salary
Select only the 'name' and 'salary' columns and display them.`,
        difficulty: "Easy",
        starterCode: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("SelectColumns").getOrCreate()

data = [(1, "Alice", 25, 50000), (2, "Bob", 30, 60000), (3, "Charlie", 35, 70000)]
df = spark.createDataFrame(data, ["id", "name", "age", "salary"])

# Your code here - select only name and salary
result = # Complete this
result.show()`,
        expectedOutput: `+-------+------+
|   name|salary|
+-------+------+
|  Alice| 50000|
|    Bob| 60000|
|Charlie| 70000|
+-------+------+`,
        testCases: JSON.stringify(["select", "name", "salary"]),
        hints: "Use the select() method with column names.",
        xpReward: 15
      },

      // Medium Challenges
      {
        title: "Filter and Transform Data",
        description: `Given a DataFrame with columns: product, price, quantity
Filter products where price > 100 and calculate total value (price * quantity).
Add a new column called 'total_value'.`,
        difficulty: "Medium",
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql.functions import col

spark = SparkSession.builder.appName("Filtering").getOrCreate()

data = [
    ("Laptop", 1200, 5),
    ("Mouse", 25, 100),
    ("Keyboard", 150, 20),
    ("Monitor", 300, 10)
]

df = spark.createDataFrame(data, ["product", "price", "quantity"])

# Your code here
result = # Complete this
result.show()`,
        expectedOutput: `+--------+-----+--------+-----------+
| product|price|quantity|total_value|
+--------+-----+--------+-----------+
|  Laptop| 1200|       5|       6000|
|Keyboard|  150|      20|       3000|
| Monitor|  300|      10|       3000|
+--------+-----+--------+-----------+`,
        testCases: JSON.stringify(["filter", "withColumn", "col", "price", "quantity"]),
        hints: "Use filter() with col('price') > 100, then withColumn() to add total_value.",
        xpReward: 20
      },
      {
        title: "Join Two DataFrames",
        description: `Join two DataFrames:
- employees: id, name, dept_id
- departments: dept_id, dept_name

Perform an inner join on dept_id.`,
        difficulty: "Medium",
        starterCode: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("Joins").getOrCreate()

emp_data = [(1, "Alice", 10), (2, "Bob", 20), (3, "Charlie", 10)]
dept_data = [(10, "Engineering"), (20, "Marketing"), (30, "Sales")]

employees = spark.createDataFrame(emp_data, ["id", "name", "dept_id"])
departments = spark.createDataFrame(dept_data, ["dept_id", "dept_name"])

# Your code here - join the DataFrames
result = # Complete this
result.show()`,
        expectedOutput: `+---+-------+-------+-----------+
| id|   name|dept_id|  dept_name|
+---+-------+-------+-----------+
|  1|  Alice|     10|Engineering|
|  3|Charlie|     10|Engineering|
|  2|    Bob|     20|  Marketing|
+---+-------+-------+-----------+`,
        testCases: JSON.stringify(["join", "dept_id", "employees", "departments"]),
        hints: "Use the join() method with the common column dept_id.",
        xpReward: 20
      },

      // Hard Challenges
      {
        title: "Group By and Aggregations",
        description: `Given sales data with columns: category, product, sales
Group by category and calculate:
- Total sales per category
- Average sales per category
- Count of products per category`,
        difficulty: "Hard",
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql.functions import sum, avg, count

spark = SparkSession.builder.appName("Aggregations").getOrCreate()

data = [
    ("Electronics", "Laptop", 50000),
    ("Electronics", "Phone", 30000),
    ("Clothing", "Shirt", 1000),
    ("Clothing", "Pants", 1500),
    ("Electronics", "Tablet", 20000)
]

df = spark.createDataFrame(data, ["category", "product", "sales"])

# Your code here
result = # Complete this
result.show()`,
        expectedOutput: `+-----------+-----------+----------+-------------+
|   category|total_sales|avg_sales|product_count|
+-----------+-----------+----------+-------------+
|Electronics|     100000|   33333.3|            3|
|   Clothing|       2500|    1250.0|            2|
+-----------+-----------+----------+-------------+`,
        testCases: JSON.stringify(["groupBy", "agg", "sum", "avg", "count"]),
        hints: "Use groupBy('category').agg() with sum(), avg(), and count() functions.",
        xpReward: 30
      },
      {
        title: "Window Functions - Ranking",
        description: `Given employee data with: name, department, salary
Use window functions to rank employees by salary within each department.`,
        difficulty: "Hard",
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql.window import Window
from pyspark.sql.functions import rank

spark = SparkSession.builder.appName("WindowFunctions").getOrCreate()

data = [
    ("Alice", "Engineering", 90000),
    ("Bob", "Engineering", 85000),
    ("Charlie", "Marketing", 70000),
    ("David", "Marketing", 75000)
]

df = spark.createDataFrame(data, ["name", "department", "salary"])

# Your code here - add rank column
result = # Complete this
result.show()`,
        expectedOutput: `+-------+-----------+------+----+
|   name| department|salary|rank|
+-------+-----------+------+----+
|  Alice|Engineering| 90000|   1|
|    Bob|Engineering| 85000|   2|
|  David|  Marketing| 75000|   1|
|Charlie|  Marketing| 70000|   2|
+-------+-----------+------+----+`,
        testCases: JSON.stringify(["Window", "partitionBy", "orderBy", "rank"]),
        hints: "Create a window spec with partitionBy('department').orderBy(desc('salary')), then use rank().",
        xpReward: 30
      }
    ];

    console.log('Starting to seed code challenges...');
    
    for (const challenge of challenges) {
      await prisma.codeChallenge.create({ data: challenge });
      console.log(`✅ Created: ${challenge.title} (${challenge.difficulty})`);
    }

    console.log(`\n🎉 Successfully seeded ${challenges.length} code challenges!`);
    return { success: true, count: challenges.length };
  } catch (error) {
    console.error('Error seeding challenges:', error);
    throw error;
  }
}

module.exports = {
  seedAllQuizzes,
  seedAllCodeChallenges
};
