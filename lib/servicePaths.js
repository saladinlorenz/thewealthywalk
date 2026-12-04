function servicePath(id) {
  return id === 'video' ? '/bulk-video-production' : '/services/' + id;
}

module.exports = { servicePath };
