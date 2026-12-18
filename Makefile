.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1497 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1497 demo

grafico:
	./bin/ara1497 grafico > assets/grafico.svg

serve:
	./bin/ara1497 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1497 grafico > /tmp/ara1497-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1497-grafico-check.svg
	./bin/ara1497 demo > /dev/null
	./bin/ara1497 explore exemplo/mundos.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
