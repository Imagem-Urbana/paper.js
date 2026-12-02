// The types of paper/core, with its features added through use():
import { Path, Point, Project, use } from '@imagem-urbana/paper/core'
import { boolean } from '@imagem-urbana/paper/boolean'
import { offset } from '@imagem-urbana/paper/offset'
import { svg } from '@imagem-urbana/paper/svg'

use(boolean, offset, svg)
new Project()
const a = Path.rectangle({ point: [0, 0], size: [10, 10] })
const b = Path.rectangle({ point: new Point(5, 0), size: [10, 10] })
const area: number = a.unite(b).area
// @ts-expect-error: not a feature
use({ feature: { name: 'colors' } })
console.log(area)
