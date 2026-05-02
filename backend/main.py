import os
import uuid
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List

app = FastAPI(title="LUMINA API", description="Monolithic Backend for LUMINA Learning Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PathRequest(BaseModel):
    goal: str
    duration: str

class MCQ(BaseModel):
    question: str
    options: List[str]
    answer: int  # index of correct option

class Task(BaseModel):
    id: str
    title: str
    description: str
    video_url: str
    doc_url: str
    quick_tests: List[MCQ]

@app.post("/generate", response_model=List[Task])
async def generate_path(request: PathRequest):
    tasks = []
    
    curriculum = {
        "Python": [
            {
                "title": "Syntax Basics", 
                "desc": "Variables, types, and control flow.", 
                "vid": "https://youtu.be/kqtD5dpn9C8", 
                "doc": "https://docs.python.org/3/tutorial/",
                "tests": [
                    {"question": "Which of the following is an immutable data type in Python?", "options": ["List", "Dictionary", "Tuple", "Set"], "answer": 2},
                    {"question": "What does the 'pass' keyword do?", "options": ["Exits the loop", "Skips to next iteration", "Does nothing (placeholder)", "Passes a variable"], "answer": 2},
                    {"question": "How do you declare a dictionary?", "options": ["d = []", "d = ()", "d = {}", "d = set()"], "answer": 2}
                ]
            },
            {
                "title": "Data Structures", 
                "desc": "Lists, dicts, sets.", 
                "vid": "https://youtu.be/R-HLU9Fl5ug", 
                "doc": "https://realpython.com/python-data-structures/",
                "tests": [
                    {"question": "Is a Python set ordered?", "options": ["Yes, always", "No, sets are unordered", "Only if sorted", "Depends on the data type"], "answer": 1},
                    {"question": "What is the time complexity of a dict lookup?", "options": ["O(n)", "O(log n)", "O(1) average", "O(n log n)"], "answer": 2},
                    {"question": "How do you add an element to a list?", "options": [".add()", ".append()", ".insert_end()", ".push()"], "answer": 1}
                ]
            },
            {
                "title": "OOP Concepts", 
                "desc": "Classes, inheritance, and polymorphism.", 
                "vid": "https://youtu.be/JeznW_7DlB0", 
                "doc": "https://realpython.com/python3-object-oriented-programming/",
                "tests": [
                    {"question": "What is the purpose of __init__ in a class?", "options": ["Destroys the object", "Initializes object attributes", "Makes the class static", "Imports modules"], "answer": 1},
                    {"question": "What is polymorphism?", "options": ["Multiple inheritance only", "Same interface, different implementations", "A type of loop", "A design pattern"], "answer": 1},
                    {"question": "How do you inherit from a parent class?", "options": ["class Child(Parent):", "class Child inherits Parent:", "class Child -> Parent:", "class Child.Parent:"], "answer": 0}
                ]
            }
        ],
        "Web Dev": [
            {
                "title": "HTML/CSS Mastery", 
                "desc": "Semantic HTML and CSS Flexbox/Grid.", 
                "vid": "https://youtu.be/G3e-cpL7ofc", 
                "doc": "https://developer.mozilla.org/en-US/docs/Web",
                "tests": [
                    {"question": "What is the difference between block and inline elements?", "options": ["No difference", "Block takes full width, inline does not", "Inline takes full width", "Block cannot have children"], "answer": 1},
                    {"question": "What does z-index control?", "options": ["Font size", "Element stacking order", "Margin spacing", "Opacity"], "answer": 1},
                    {"question": "When should you use CSS Grid over Flexbox?", "options": ["For single-axis layouts", "For two-dimensional layouts", "Never", "Only for images"], "answer": 1}
                ]
            },
            {
                "title": "JavaScript Deep Dive", 
                "desc": "Closures, promises, event loop.", 
                "vid": "https://youtu.be/8aGhZQkoFbQ", 
                "doc": "https://javascript.info/",
                "tests": [
                    {"question": "What is a closure in JavaScript?", "options": ["A syntax error", "A function with access to its outer scope", "A type of loop", "A way to close the browser"], "answer": 1},
                    {"question": "What does the event loop do?", "options": ["Handles CSS animations", "Manages async callback execution", "Compiles JavaScript", "Creates DOM elements"], "answer": 1},
                    {"question": "What is the difference between Promise.all and Promise.race?", "options": ["No difference", ".all waits for all, .race returns the first settled", ".race waits for all", ".all returns the first"], "answer": 1}
                ]
            },
            {
                "title": "React Foundations", 
                "desc": "Components, state, props.", 
                "vid": "https://youtu.be/bMknfKXIFA8", 
                "doc": "https://react.dev/learn",
                "tests": [
                    {"question": "What is the Virtual DOM?", "options": ["A browser API", "A lightweight copy of the real DOM for efficient updates", "A CSS framework", "A database"], "answer": 1},
                    {"question": "What is the key difference between state and props?", "options": ["No difference", "State is internal and mutable, props are external and read-only", "Props are mutable", "State comes from parent"], "answer": 1},
                    {"question": "What happens if you pass an empty array to useEffect?", "options": ["It runs every render", "It runs only once on mount", "It never runs", "It causes an error"], "answer": 1}
                ]
            }
        ],
        "AIML": [
            {
                "title": "Linear Algebra Basics", 
                "desc": "Vectors, matrices, and transformations.", 
                "vid": "https://youtu.be/fNk_zzaMoSs", 
                "doc": "https://mathinsight.org/matrix_vector_multiplication",
                "tests": [
                    {"question": "What is a determinant used for?", "options": ["Finding matrix inverse and properties", "Sorting data", "Training models", "Rendering graphics"], "answer": 0},
                    {"question": "What is an eigenvector?", "options": ["A random vector", "A vector that only scales under a transformation", "A unit vector", "A zero vector"], "answer": 1},
                    {"question": "What is the result of multiplying a 2x3 matrix by a 3x1 vector?", "options": ["3x3 matrix", "2x1 vector", "1x2 vector", "Not possible"], "answer": 1}
                ]
            },
            {
                "title": "Neural Networks 101", 
                "desc": "Perceptrons, weights, and biases.", 
                "vid": "https://youtu.be/aircAruvnKk", 
                "doc": "https://scikit-learn.org/stable/modules/neural_networks_supervised.html",
                "tests": [
                    {"question": "What is an activation function?", "options": ["A loss metric", "A function that introduces non-linearity", "A data loader", "A regularizer"], "answer": 1},
                    {"question": "What does backpropagation compute?", "options": ["Forward pass outputs", "Gradients of the loss w.r.t. weights", "Data augmentation", "Batch normalization"], "answer": 1},
                    {"question": "What is a loss function?", "options": ["Measures model error", "Activates neurons", "Loads datasets", "Splits data"], "answer": 0}
                ]
            },
            {
                "title": "PyTorch Fundamentals", 
                "desc": "Tensors and computational graphs.", 
                "vid": "https://youtu.be/V_xro1bcAuA", 
                "doc": "https://pytorch.org/tutorials/",
                "tests": [
                    {"question": "What differentiates a PyTorch tensor from a NumPy array?", "options": ["Nothing", "GPU support and autograd", "Tensors are slower", "NumPy has autograd"], "answer": 1},
                    {"question": "What is autograd in PyTorch?", "options": ["A data loader", "Automatic differentiation engine", "A model zoo", "A visualization tool"], "answer": 1},
                    {"question": "What does learning rate control?", "options": ["Batch size", "Step size during gradient descent", "Number of epochs", "Model architecture"], "answer": 1}
                ]
            }
        ],
        "Full-Stack": [
            {
                "title": "API Design", 
                "desc": "RESTful principles and GraphQL.", 
                "vid": "https://youtu.be/-mN3VyJuCjM", 
                "doc": "https://restfulapi.net/",
                "tests": [
                    {"question": "What is the difference between PUT and PATCH?", "options": ["No difference", "PUT replaces entirely, PATCH updates partially", "PATCH replaces entirely", "PUT is for deletion"], "answer": 1},
                    {"question": "What does HTTP status code 404 mean?", "options": ["Success", "Server error", "Not found", "Unauthorized"], "answer": 2},
                    {"question": "What is GraphQL's main advantage over REST?", "options": ["Faster server", "Client specifies exact data needed", "No network calls", "Built-in auth"], "answer": 1}
                ]
            },
            {
                "title": "Database Architecture", 
                "desc": "SQL vs NoSQL modeling.", 
                "vid": "https://youtu.be/ztHopE5Wnpc", 
                "doc": "https://www.mongodb.com/nosql-explained",
                "tests": [
                    {"question": "What does ACID stand for in databases?", "options": ["A data format", "Atomicity, Consistency, Isolation, Durability", "A query language", "A NoSQL feature"], "answer": 1},
                    {"question": "When is NoSQL preferred over SQL?", "options": ["Always", "For highly structured relational data", "For flexible schemas and horizontal scaling", "Never"], "answer": 2},
                    {"question": "What is a foreign key?", "options": ["A primary key copy", "A reference to a primary key in another table", "An index", "A stored procedure"], "answer": 1}
                ]
            },
            {
                "title": "Authentication", 
                "desc": "JWT, OAuth, and sessions.", 
                "vid": "https://youtu.be/mbsmsi7l3r4", 
                "doc": "https://jwt.io/introduction",
                "tests": [
                    {"question": "What is a JWT?", "options": ["A database", "A JSON-based token for stateless authentication", "A CSS framework", "A server type"], "answer": 1},
                    {"question": "Where should you store JWTs in a browser?", "options": ["In the URL", "In an httpOnly cookie", "In plain localStorage always", "In the DOM"], "answer": 1},
                    {"question": "What is OAuth 2.0?", "options": ["A hashing algorithm", "An authorization framework for third-party access", "A database protocol", "A CSS standard"], "answer": 1}
                ]
            }
        ],
        "Cloud Computing": [
            {
                "title": "Containerization", 
                "desc": "Docker basics and image building.", 
                "vid": "https://youtu.be/Gjnup-PuquQ", 
                "doc": "https://docs.docker.com/",
                "tests": [
                    {"question": "What is the difference between a Docker image and a container?", "options": ["No difference", "Image is a blueprint, container is a running instance", "Container is a blueprint", "Images run on bare metal"], "answer": 1},
                    {"question": "What does docker-compose do?", "options": ["Builds images only", "Orchestrates multi-container applications", "Deploys to cloud", "Monitors containers"], "answer": 1},
                    {"question": "What is a Dockerfile?", "options": ["A running container", "A script that defines how to build an image", "A log file", "A config for Kubernetes"], "answer": 1}
                ]
            },
            {
                "title": "Orchestration", 
                "desc": "Kubernetes pods, nodes, and deployments.", 
                "vid": "https://youtu.be/X48VuDVv0do", 
                "doc": "https://kubernetes.io/docs/concepts/",
                "tests": [
                    {"question": "What is a Pod in Kubernetes?", "options": ["A virtual machine", "The smallest deployable unit (one or more containers)", "A network switch", "A storage volume"], "answer": 1},
                    {"question": "What do ReplicaSets ensure?", "options": ["Data backup", "A specified number of pod replicas are running", "Network routing", "Image building"], "answer": 1},
                    {"question": "What is a Kubernetes Service?", "options": ["A container", "An abstraction that exposes pods to network traffic", "A build tool", "A monitoring dashboard"], "answer": 1}
                ]
            },
            {
                "title": "Serverless & CI/CD", 
                "desc": "AWS Lambda and GitHub Actions.", 
                "vid": "https://youtu.be/eOBq__h4OJ4", 
                "doc": "https://aws.amazon.com/serverless/",
                "tests": [
                    {"question": "What is a 'cold start' in serverless?", "options": ["A server crash", "Latency from initializing a new function instance", "A deployment error", "A security vulnerability"], "answer": 1},
                    {"question": "What does CI/CD stand for?", "options": ["Code Integration / Code Delivery", "Continuous Integration / Continuous Deployment", "Container Instance / Container Delivery", "Cloud Integration / Cloud Deployment"], "answer": 1},
                    {"question": "What is a key benefit of serverless architecture?", "options": ["Manual scaling", "No infrastructure management and pay-per-use", "Requires dedicated servers", "Only works with Python"], "answer": 1}
                ]
            }
        ]
    }
    
    goal_topics = curriculum.get(request.goal, curriculum["Python"])
    num_topics = len(goal_topics)
    
    is_self_paced = request.duration == "Self Paced"
    duration_days = num_topics if is_self_paced else int(request.duration)
    
    for i in range(duration_days):
        topic_idx = i % num_topics
        base_topic = goal_topics[topic_idx]
        
        task_title = f"Step {i+1}: {base_topic['title']}" if is_self_paced else f"Day {i+1}: {base_topic['title']}"
        
        mcqs = [MCQ(**t) for t in base_topic["tests"]]
        
        tasks.append(
            Task(
                id=str(uuid.uuid4()),
                title=task_title,
                description=base_topic["desc"],
                video_url=base_topic["vid"],
                doc_url=base_topic["doc"],
                quick_tests=mcqs
            )
        )
        
    return tasks

# Resolve frontend dist path — works both locally and in Docker container
frontend_dist_candidates = [
    os.path.join(os.path.dirname(__file__), "../frontend/dist"),  # local dev
    os.path.join(os.path.dirname(__file__), "frontend/dist"),     # Docker container
]

frontend_dist = None
for candidate in frontend_dist_candidates:
    if os.path.exists(candidate):
        frontend_dist = candidate
        break

if frontend_dist:
    app.mount("/", StaticFiles(directory=frontend_dist, html=True), name="frontend")
else:
    @app.get("/")
    async def root():
        return {"message": "API is running. Frontend dist not found. Run 'npm run build' in frontend directory."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
