# An AI job finder in n8n

Every morning, this opens the job pages of 16 companies, reads every new tech internship with a free AI on your own laptop, and keeps only the ones you can really apply to.

The student, Maya, is made up. The companies and the internships are real, from the public Greenhouse job API.

## How it works

| Workflow | What it does |
|---|---|
| `find_internships` | gets all the jobs, filters them, skips the ones it has seen, cleans the text, reads each one, saves it |
| `read_one_job` | the AI fills in a small form (degree, country, dates, work), and `rules.js` decides |
| `my_internships_page` | shows the ones that fit on a web page |
| `ask_about_my_internships` | a chat agent that gets the list with every message, and can save what you applied to |
| `read_one_job_v1` | the first version, which asks the AI for a score out of 100 |
| `test_v1`, `test_v2` | run a version on jobs with a known answer, and count |

## Results

| Version | 42 jobs I used while building | 65 new jobs |
|---|---|---|
| Score out of 100 | 28 | |
| AI reads facts, my rules decide | 32 | |
| Rules fixed | 40 | 62 (first time it saw them) |
| Final version | 38 | 65 |

The last row isn't a fair test for the 65 any more, because I read those mistakes before the last fix. Only one of the 65 is a yes, so it's mostly good at saying no. Read the post before you apply.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer, and [Ollama](https://ollama.com).

1. `ollama pull qwen2.5:7b`
2. `./start.sh`, then open http://localhost:5678 and make a local account
3. Add an Ollama credential with the address `http://127.0.0.1:11434`
4. Make a data table called `internships` with these columns: `job_id`, `company`, `title`, `place`, `link`, `work`, `why`, `status` (string) and `fits` (boolean)
5. Import the files in `workflows/`, `read_one_job` first. Open each one, and pick your table, your credential and the `Read one job` workflow where a node asks for it
6. For the tests, run `node evals/get_texts.js`, and make a table called `test_jobs` from `evals/with_text/questions.csv`

## Make it yours

- `companies.js`: the word after `greenhouse.io/` in a company's job page
- `rules.js`: your degree, your country, your graduation date
- `resume.md` and `helper.md`: who the chat is helping

`evals/` has the jobs and the right answers, without the job texts, because those belong to the companies. `get_texts.js` gets them from the job API. Companies take posts down, so some will be missing after a while.
