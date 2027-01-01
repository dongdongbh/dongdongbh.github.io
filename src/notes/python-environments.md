---
title: "Python versions and environments"
permalink: /notes/python-environments/
description: "Short commands for virtualenv and conda, with links to pyenv and pip."
topic: Machine learning
date: 2018-11-05T00:00:00-05:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

An **environment** keeps one project's packages separate from the others.

## virtualenv

```bash
virtualenv ENV
source ENV/bin/activate
deactivate
```

See the [virtualenv documentation](https://virtualenv.pypa.io/en/latest/).

## conda

```bash
conda create --name env_name python
conda activate env_name
conda deactivate
```

See [managing environments with conda](https://docs.conda.io/projects/conda/en/latest/user-guide/tasks/manage-environments.html).

## Other tools

- [pyenv](https://github.com/pyenv/pyenv) installs and switches between Python versions. See its [command list](https://github.com/pyenv/pyenv/blob/master/COMMANDS.md).
- [pip](https://pip.pypa.io/en/stable/installation/) installs packages into the active environment.
