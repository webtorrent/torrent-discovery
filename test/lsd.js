import Discovery from '../index.js'
import randombytes from 'randombytes'
import test from 'tape'

const infoHash = 'd2474e86c95b19b8bcfdb92bc12c9d44667cfa36'
const create = () => new Discovery({ infoHash, peerId: randombytes(20), port: 6000, dht: false, tracker: false })

test('lsd: ignore peers of other torrents', t => {
  const discovery = create()
  const peers = []
  discovery.on('peer', (...args) => peers.push(args))

  discovery.lsd.emit('peer', '192.168.0.2:6881', randombytes(20).toString('hex'))
  discovery.lsd.emit('peer', '192.168.0.3:6881', infoHash)
  discovery.lsd.emit('peer', '192.168.0.4:6881', infoHash.toUpperCase())

  t.deepEqual(peers, [['192.168.0.3:6881', 'lsd'], ['192.168.0.4:6881', 'lsd']])
  discovery.destroy(() => t.end())
})
